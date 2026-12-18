// Each item belongs to exactly one cafeteria.
const menuGroups = [
  [
    ['Plain Dosa','Crisp rice crepe with sambar and chutney',45,8,'food','dosa'],
    ['Idli Sambar','Steamed rice cakes with hot sambar',35,6,'food','idli'],
    ['Vegetable Upma','Semolina with vegetables and curry leaves',40,7,'food','upma'],
    ['Chapatti & Curry','Soft whole-wheat chapatti with vegetable curry',60,10,'food','chapatti'],
    ['Kerala Porotta','Layered flatbread served with veg kurma',65,12,'food','porotta'],
    ['Egg Roll','Spiced egg wrapped in a warm flatbread',75,10,'food','roll'],
    ['Pineapple Juice','Fresh pineapple juice over ice',50,4,'drink','juice','#f2bb36'],
    ['Ginger Tea','Black tea brewed with fresh ginger and milk',20,5,'drink','tea','#b87942'],
    ['Lime Soda','Sparkling lime with a pinch of salt',35,4,'drink','soda','#a6c95b']
  ],
  [
    ['Chicken Shawarma','Spiced chicken, garlic sauce and vegetables in pita',120,14,'food','shawarma'],
    ['Veggie Roll','Crunchy vegetables and chutney in a toasted wrap',70,9,'food','roll'],
    ['Gobi Manchurian','Crispy cauliflower tossed in Indo-Chinese sauce',95,15,'food','gobi'],
    ['Chicken Noodles','Wok-tossed noodles with chicken and vegetables',110,14,'food','noodles'],
    ['Schezwan Fried Rice','Wok-fried rice with vegetables and chilli',90,12,'food','rice'],
    ['Guava Juice','Fresh guava juice with a hint of lime',45,4,'drink','juice','#efa18b'],
    ['Orange Juice','Freshly squeezed orange juice',55,5,'drink','juice','#ef8f24'],
    ['Energy Drink','Chilled citrus-flavoured energy drink',80,2,'drink','can','#62d9b4']
  ],
  [
    ['Paneer Tikka','Grilled marinated paneer with peppers',115,15,'food','paneer'],
    ['Vegetable Biryani','Fragrant basmati rice with vegetables and raita',100,15,'food','rice'],
    ['Egg Sandwich','Toasted sandwich with seasoned egg filling',75,8,'food','sandwich'],
    ['Rava Kesari','Warm semolina sweet with ghee and cashews',40,7,'food','sweet'],
    ['Mushroom Toast','Sautéed mushrooms on crisp buttered toast',85,10,'food','toast'],
    ['Horlicks','Warm malted milk drink',40,5,'drink','malt','#c39a62'],
    ['Mango Juice','Thick mango fruit juice served chilled',60,4,'drink','juice','#f5a92b'],
    ['Watermelon Juice','Refreshing watermelon juice over ice',50,4,'drink','juice','#eb626b'],
    ['Filter Coffee','South Indian filter coffee with frothy milk',30,6,'drink','tea','#905b37']
  ]
];
const menuItems = menuGroups.flatMap((group,block)=>group.map((entry,n)=>({
  id:100+block*20+n,block,name:entry[0],desc:entry[1],price:entry[2],time:entry[3],
  type:entry[4],kind:entry[5],color:entry[6]
})));

function menuArt(item){
  const id=item.id, kind=item.kind, color=item.color||'#b67942';
  const plate='<ellipse cx="160" cy="116" rx="111" ry="49" fill="#10191d" opacity=".55"/><ellipse cx="160" cy="105" rx="106" ry="48" fill="#bdc9c2"/><ellipse cx="160" cy="101" rx="102" ry="45" fill="#e0e5db"/><ellipse cx="160" cy="100" rx="88" ry="36" fill="#aebeb3"/>';
  const bits=(num,draw)=>Array.from({length:num},(_,n)=>{
    const a=n*2.4,r=12+Math.sqrt(n/num)*65;
    return draw(160+Math.cos(a)*r,99+Math.sin(a)*r*.43,n);
  }).join('');
  let art='';
  if(['juice','soda','tea','malt','can'].includes(kind)){
    const cup=kind==='tea'||kind==='malt';
    art='<ellipse cx="160" cy="157" rx="53" ry="12" fill="#0c1519" opacity=".55"/>';
    if(kind==='can'){
      art+='<rect x="126" y="30" width="68" height="126" rx="13" fill="url(#liquid'+id+')"/><ellipse cx="160" cy="34" rx="32" ry="8" fill="#bdc8c8"/><path d="m163 56-22 38h18l-5 29 28-42h-20z" fill="#e7ffed"/>';
    }else{
      if(cup)art+='<path d="M197 73q39-5 34 23t-35 23" fill="none" stroke="#d1d9d0" stroke-width="10"/>';
      art+='<path d="M114 48h92l-10 101q-36 17-72 0z" fill="url(#liquid'+id+')" stroke="#a6b7b0" stroke-width="2"/><ellipse cx="160" cy="48" rx="46" ry="12" fill="'+(cup?'#d6ae7e':color)+'"/>';
      if(cup)art+='<path d="M135 48q12-10 25 0q13-10 25 0q-25 13-50 0" fill="#f6e5bc"/>';
      else art+='<path d="m128 52 16-6 8 12-17 5zm31-2 18-5 9 12-19 6zm18 15 15 2-2 15-17-2z" fill="#fff" opacity=".35"/><circle cx="204" cy="48" r="17" fill="#d4b955"/><circle cx="204" cy="48" r="12" fill="#f0d879"/>';
      art+='<path d="M114 48h92l-10 101q-36 17-72 0z" fill="url(#shine'+id+')"/>';
    }
  }else{
    art=plate;
    if(kind==='dosa'){
      art+='<path d="m65 113 118-63q17-5 27 10l45 48-148 38q-29 4-42-33" fill="url(#bread'+id+')" stroke="#9a542a" stroke-width="2"/><ellipse cx="91" cy="122" rx="24" ry="17" transform="rotate(20 91 122)" fill="#b97932"/><path d="m108 110 102-49" stroke="#edb66b" stroke-width="3"/>';
    }else if(kind==='idli'){
      [[121,96],[176,83],[188,113]].forEach(([x,y])=>{art+='<ellipse cx="'+x+'" cy="'+(y+5)+'" rx="32" ry="19" fill="#b9c6b8"/><ellipse cx="'+x+'" cy="'+y+'" rx="32" ry="19" fill="#fff3d7"/>';});
    }else if(kind==='roll'||kind==='shawarma'){
      art+='<g transform="rotate(-18 160 100)"><path d="M81 83q-12 22 0 43h149q20-23 0-43z" fill="url(#bread'+id+')" stroke="#a66231" stroke-width="2"/><ellipse cx="230" cy="104" rx="15" ry="22" fill="#774b2d"/>';
      for(let n=0;n<14;n++)art+='<circle cx="'+(222+n%4*5)+'" cy="'+(91+Math.floor(n/4)*8)+'" r="3" fill="'+['#70a046','#d88d43','#e0bd65'][n%3]+'"/>';
      art+='</g>';
    }else if(['chapatti','porotta','sandwich','toast'].includes(kind)){
      if(kind==='sandwich'||kind==='toast'){
        art+='<path d="m72 113 79-57 99 45-85 48z" fill="#94502c"/><path d="m72 105 79-57 99 45-85 48z" fill="#78a449"/><path d="m72 98 79-57 99 45-85 48z" fill="url(#bread'+id+')" stroke="#a76632" stroke-width="2"/>';
      }else{
        for(let n=0;n<3;n++)art+='<ellipse cx="'+(145+n*9)+'" cy="'+(113-n*10)+'" rx="67" ry="26" fill="url(#bread'+id+')" stroke="#9d6232" stroke-width="2"/>';
        art+=bits(28,(x,y)=>'<ellipse cx="'+x+'" cy="'+(y-12)+'" rx="3" ry="1.7" fill="#95552d" opacity=".6"/>');
      }
    }else if(kind==='noodles'){
      art+='<ellipse cx="160" cy="99" rx="81" ry="34" fill="#a85c26"/>';
      for(let n=0;n<23;n++)art+='<path d="M'+(94+n%5*7)+' '+(79+n*2)+'q25 -16 50 0t50 0" stroke="'+(n%2?'#efbe65':'#d8953e')+'" stroke-width="3" fill="none"/>';
      art+=bits(18,(x,y,n)=>'<rect x="'+x+'" y="'+(y-9)+'" width="9" height="4" rx="2" fill="'+(n%2?'#62a34e':'#d96c35')+'"/>');
    }else{
      const base={upma:'#e0bd70',gobi:'#a74624',rice:'#dfab57',paneer:'#98532d',sweet:'#edae3b'}[kind]||'#c58b4c';
      art+='<ellipse cx="160" cy="99" rx="83" ry="34" fill="'+base+'"/>';
      art+=bits(65,(x,y,n)=>kind==='gobi'||kind==='paneer'
        ?'<rect x="'+x+'" y="'+y+'" width="13" height="9" rx="'+(kind==='gobi'?5:2)+'" fill="'+['#e68a3e','#bb582b','#e5a053'][n%3]+'" transform="rotate('+n*23+' '+x+' '+y+')"/>'
        :'<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="2" fill="'+['#f3d48b','#d89843','#e7bb66'][n%3]+'" transform="rotate('+n*17+' '+x+' '+y+')"/>');
      art+=bits(15,(x,y,n)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4" ry="2.5" fill="'+(n%2?'#609446':'#dc7840')+'"/>');
    }
  }
  return '<svg class="food-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+
    '<radialGradient id="back'+id+'" cx="48%" cy="38%" r="75%"><stop stop-color="#41565b"/><stop offset="1" stop-color="#19262f"/></radialGradient>'+
    '<linearGradient id="bread'+id+'" x2=".2" y2="1"><stop stop-color="#f7cd79"/><stop offset=".55" stop-color="#d68a40"/><stop offset="1" stop-color="#99502a"/></linearGradient>'+
    '<linearGradient id="liquid'+id+'" x2="1" y2=".2"><stop stop-color="'+color+'"/><stop offset=".5" stop-color="'+color+'"/><stop offset="1" stop-color="'+color+'" stop-opacity=".7"/></linearGradient>'+
    '<linearGradient id="shine'+id+'" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient></defs>'+
    '<path d="M0 0h320v180H0z" fill="url(#back'+id+')"/>'+art+'</svg>';
}
