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
  function calculate(items,products,config,kind='si',ship=0,discount=0){
    config={...data.defaults,...config};
    const totalWeight=items.reduce((sum,row)=>sum+(validWeight(row.w)?row.w:0),0);
    const map=new Map(products.map(p=>[p.id,p]));
    const lines=items.map(row=>{
      const product=map.get(row.productId);let result;
      if(!product||!validWeight(row.w))result={error:!product?'Sản phẩm không tồn tại.':'Nhập khối lượng nguyên dương (g).'};
      else if(row.manual!==''&&row.manual!==null&&row.manual!==undefined){result=validMoney(row.manual)?{amount:row.manual,label:'Thành tiền nhập tay',manual:true}:{error:'Thành tiền nhập tay không hợp lệ.'};}
      else if(kind==='ctv'&&(config.ctvMode==='unset'||config.ctvMode==='manual'))result={error:config.ctvMode==='unset'?'Chưa cài đặt giá CTV.':'CTV: nhập thành tiền riêng.'};
      else {result=wholesale(product,row.w,totalWeight,config);if(!result.error&&kind==='ctv'&&config.ctvMode==='percent'){
        const amount=Math.round(result.amount*(1+config.ctvPercent/100));result=validMoney(amount)?{...result,amount,label:result.label+' · CTV '+(config.ctvPercent>0?'+':'')+config.ctvPercent+'%'}:{error:'Tỷ lệ CTV không hợp lệ.'};
      }else if(!result.error&&kind==='ctv')result={...result,label:result.label+' · CTV bằng giá sỉ'};}
      return {...row,product,...result};
    });
    const subtotal=lines.reduce((s,l)=>s+(validMoney(l.amount)?l.amount:0),0);
    const complete=items.length>0&&lines.every(l=>!l.error)&&validMoney(ship)&&validMoney(discount)&&discount<=subtotal+ship;
    const due=complete?subtotal+ship-discount:null;
    const duplicates=items.filter((row,i)=>items.findIndex(r=>r.productId===row.productId)!==i).length;
    return {lines,totalWeight,subtotal,due,complete,eligible:totalWeight>=config.threshold,duplicates,ship,discount,saving:lines.reduce((s,l)=>s+(l.saving||0),0)};
  }
  const api={calculate,wholesale,fmt,weightFmt,validMoney,validWeight};root.NhaTiPricing=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
