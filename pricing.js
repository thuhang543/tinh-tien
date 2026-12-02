(function(root){
  const data=root.NhaTiData||(typeof require==='function'?require('./data.js'):null);
  const validMoney=v=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=0;
  const validWeight=v=>Number.isSafeInteger(v)&&v>0;
  const fmt=v=>new Intl.NumberFormat('vi-VN').format(v)+'đ';
  const weightFmt=v=>v<1000?v+'g':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:3}).format(v/1000)+'kg';
  function wholesale(p,w,total,config){
    if(!p)return {error:'Sản phẩm không tồn tại.'};
    if(!validWeight(w))return {error:'Nhập khối lượng nguyên dương (g).'};
    const prices=p.prices||{};
    const has=k=>validMoney(prices[k]);
    if(w<1000){if(!has(w))return {error:'Chưa có giá cho quy cách này.'};return {amount:prices[w],label:'Giá gói '+weightFmt(w),base:prices[w]};}
    if(w===3000){if(!has(w))return {error:'Chưa có giá cột 3kg.'};return {amount:prices[w]*3,base:prices[w]*3,label:'Giá cột 3kg · '+fmt(prices[w])+'/kg'};}
    if(w===5000||w===10000){if(total<config.bulkMin)return {error:'Đơn chưa đạt mốc áp dụng giá thùng.'};if(!has(w))return {error:'Chưa có giá thùng '+weightFmt(w)+'.'};return {amount:prices[w]*(w/1000),base:prices[w]*(w/1000),label:'Giá thùng '+weightFmt(w)+' · '+fmt(prices[w])+'/kg'};}
    if(w===1000||w===2000||(config.allowFraction&&w>=1000&&w<=2000)){
      if(!has(1000))return {error:'Chưa có giá cột 1kg.'};
      const base=Math.round(prices[1000]*w/1000);
      const cut=total>=config.threshold?Math.round(config.reduction*(config.reductionMode==='perKg'?w/1000:1)):0;
      if(cut>base)return {error:'Mức giảm vượt giá hàng. Kiểm tra cài đặt.'};
      return {amount:base-cut,base,label:cut?'Giá 1kg − '+fmt(config.reduction)+(config.reductionMode==='perKg'?'/kg':'/dòng'):'Giá cột 1kg',saving:cut};
    }
    return {error:'Quy cách chưa có quy tắc. Tách thành các gói có giá hoặc nhập thành tiền.'};
  }
  const supplied=v=>v!==null&&v!==undefined&&v!=='';
  function priceFor(product,w,totalWeight,config,kind){
    if(kind==='ctv'&&['unset','manual'].includes(config.ctvMode))return {error:'Chưa có giá CTV tự động. Nhập đơn giá hoặc thành tiền.'};
    let result=wholesale(product,w,totalWeight,config);
    if(!result.error&&kind==='ctv'){
      if(config.ctvMode==='percent'){
        const amount=Math.round(result.amount*(1+config.ctvPercent/100));
        if(!validMoney(amount))return {error:'Tỷ lệ CTV không hợp lệ.'};
        result={...result,amount,label:result.label+' · CTV '+(config.ctvPercent>0?'+':'')+config.ctvPercent+'%'};
      }else result={...result,label:result.label+' · CTV bằng giá sỉ'};
    }
    return result;
  }
  function calculate(items,products,config,kind='si',ship=0,discount=0){
    config={...data.defaults,...config};
    const totalWeight=items.reduce((sum,row)=>sum+(validWeight(row.w)?row.w:0),0);
    const map=new Map(products.map(p=>[p.id,p]));
    const lines=items.map(row=>{
      const product=map.get(row.productId);const w=row.w;
      if(!product||!validWeight(w))return {...row,product,error:!product?'Sản phẩm không tồn tại.':'Nhập khối lượng nguyên dương (g).'};
      // Base price without the quantity discount, for the editable price field.
      const normal=priceFor(product,w,totalWeight,{...config,reduction:0},kind);
      const referenceUnit=normal.error?null:(w<1000?normal.amount:normal.amount*1000/w);
      if(supplied(row.manual))return {...row,product,referenceUnit,...(validMoney(row.manual)?{amount:row.manual,label:'Thành tiền nhập tay',manualOverride:true}:{error:'Thành tiền nhập tay không hợp lệ.'})};
      const override=supplied(row.unitPrice), explicitDiscount=supplied(row.discountPerKg);
      const perKg=explicitDiscount?row.discountPerKg:0;
      const lineDiscount=supplied(row.lineDiscount)?row.lineDiscount:0;
      if((override&&!validMoney(row.unitPrice))||!validMoney(perKg)||!validMoney(lineDiscount))return {...row,product,referenceUnit,error:'Đơn giá và mức giảm phải là số nguyên không âm.'};
      // A manually entered per-kg discount replaces the global automatic one,
      // rather than stacking it twice. A manual price also bypasses global pricing.
      let result=override?{amount:Math.round(row.unitPrice*(w<1000?1:w/1000)),label:'Đơn giá nhập tay'}:priceFor(product,w,totalWeight,{...config,reduction:config.autoReduction&&!explicitDiscount?config.reduction:0},kind);
      if(result.error)return {...row,product,referenceUnit,...result};
      const extra=Math.round(perKg*w/1000)+lineDiscount;
      const amount=result.amount-extra;
      if(!validMoney(result.amount)||!validMoney(extra)||!validMoney(amount))return {...row,product,referenceUnit,error:'Mức giảm vượt giá hàng hoặc giá không hợp lệ.'};
      const saving=extra+(!override&&config.autoReduction&&!explicitDiscount&&!normal.error?Math.max(0,normal.amount-result.amount):0);
      const label=result.label+(perKg?' · Giảm '+fmt(perKg)+'/kg':'')+(lineDiscount?' · Giảm '+fmt(lineDiscount)+'/dòng':'');
      return {...row,product,referenceUnit,...result,amount,label,saving,manualSaving:extra};
    });
    const subtotal=lines.reduce((s,l)=>s+(validMoney(l.amount)?l.amount:0),0);
    const complete=items.length>0&&lines.every(l=>!l.error)&&validMoney(ship)&&validMoney(discount)&&discount<=subtotal+ship;
    const due=complete?subtotal+ship-discount:null;
    const duplicates=items.filter((row,i)=>items.findIndex(r=>r.productId===row.productId)!==i).length;
    return {lines,totalWeight,subtotal,due,complete,eligible:totalWeight>=config.threshold,duplicates,ship,discount,saving:lines.reduce((s,l)=>s+(l.saving||0),0)};
  }
  const api={calculate,wholesale,fmt,weightFmt,validMoney,validWeight};root.NhaTiPricing=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
