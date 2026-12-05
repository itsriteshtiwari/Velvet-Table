import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Clock3, Instagram, MapPin, Phone, Plus, Minus, ShoppingBag, X, Utensils, Sparkles } from 'lucide-react'

const menu = [
  { id:'starters', label:'To begin', eyebrow:'01 — FIRST IMPRESSIONS', title:'A little something to start', intro:'A thoughtful opening act. Made for sharing, lingering, and that first sip.', items:[
    {name:'Burrata & Heirloom Tomato',desc:'Creamy burrata, sun-ripened tomatoes, basil oil, toasted sourdough.',price:420,tag:'Guest favourite',img:'photo-1608039829572-78524f79c4c7'},
    {name:'Truffle Parmesan Fries',desc:'Hand-cut potatoes, black truffle, aged parmesan, rosemary sea salt.',price:290,tag:'Vegetarian',img:'photo-1573080496219-bb080dd4f877'},
    {name:'Crispy Calamari',desc:'Light tempura, pickled chilli, lemon aioli, fresh herbs.',price:380,tag:'House special',img:'photo-1599487488170-d11ec9c172f0'},
    {name:'Roasted Pumpkin Soup',desc:'Silky pumpkin, brown butter, toasted pepitas, warm focaccia.',price:260,tag:'Vegetarian',img:'photo-1476718406336-bb5a9690ee2a'}]},
  { id:'mains', label:'The main event', eyebrow:'02 — MADE TO REMEMBER', title:'The heart of the table', intro:'Beautiful ingredients, patient cooking, and plates that make an occasion of dinner.', items:[
    {name:'Wild Mushroom Risotto',desc:'Arborio rice, forest mushrooms, parmesan snow, a little truffle.',price:590,tag:'Vegetarian',img:'photo-1476124369491-e7addf5db371'},
    {name:'Butter Garlic Prawns',desc:'Pan-seared prawns, garlic butter, parsley, lemon rice.',price:720,tag:'Bestseller',img:'photo-1565680018434-b513d5e5fd47'},
    {name:'Charcoal Grilled Chicken',desc:'Herb-brined chicken, smoked jus, crushed baby potatoes.',price:640,tag:'Chef’s pick',img:'photo-1532550907401-a500c9a57435'},
    {name:'Garden Pesto Pasta',desc:'Fresh basil pesto, cherry tomatoes, parmesan, toasted pine nuts.',price:490,tag:'Vegetarian',img:'photo-1473093295043-cdd812d0e601'}]},
  { id:'desserts', label:'Sweet endings', eyebrow:'03 — SAVE A LITTLE ROOM', title:'One more lovely thing', intro:'A final note, best enjoyed slowly. Because the best evenings deserve a sweet ending.', items:[
    {name:'Dark Chocolate Fondant',desc:'Warm chocolate centre, vanilla bean gelato, cocoa crumble.',price:340,tag:'Most loved',img:'photo-1606313564200-e75d5e30476c'},
    {name:'Classic Tiramisu',desc:'Espresso-soaked sponge, mascarpone cream, delicate cocoa.',price:320,tag:'Classic',img:'photo-1571877227200-a0d98ea607e9'},
    {name:'New York Cheesecake',desc:'Baked cream cheese, berry compote, buttery biscuit base.',price:310,tag:'Guest favourite',img:'photo-1533134242443-d4fd215305ad'},
    {name:'Seasonal Fruit Sorbet',desc:'A refreshing trio of seasonal fruits, made in-house.',price:240,tag:'Vegan',img:'photo-1488900128323-21503983a07e'}]},
  { id:'drinks', label:'Raise a glass', eyebrow:'04 — SOMETHING TO SIP', title:'A toast to the moment', intro:'From slow mornings to long dinners, find your perfect pour.', items:[
    {name:'Rosemary Citrus Cooler',desc:'Fresh orange, lime, rosemary syrup, sparkling water.',price:220,tag:'Refreshing',img:'photo-1513558161293-cdaf765edfd4'},
    {name:'Cold Brew Tonic',desc:'Slow-steeped coffee, tonic, orange peel, plenty of ice.',price:240,tag:'House favourite',img:'photo-1461023058943-07fcbe16d735'},
    {name:'Berry Hibiscus Iced Tea',desc:'Hibiscus, muddled berries, lemon, a touch of wild honey.',price:190,tag:'Zero proof',img:'photo-1556679343-c7306c1976bc'},
    {name:'Vanilla Bean Shake',desc:'Hand-spun vanilla bean ice cream, fresh milk, cream.',price:260,tag:'Classic',img:'photo-1572490122747-3968b75cc699'}]}
]

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`

function App(){
  const [page,setPage] = useState(0)
  const [cart,setCart] = useState([])
  const [cartOpen,setCartOpen] = useState(false)
  const [category,setCategory] = useState('all')
  const [notice,setNotice] = useState('')
  const [turnDirection,setTurnDirection] = useState('forward')
  const touchStartX = useRef(null)
  const current = menu[page]
  const count = cart.reduce((n,x)=>n+x.qty,0)
  const total = cart.reduce((n,x)=>n+x.qty*x.price,0)
  const filtered = useMemo(()=>category==='all'?current.items:current.items.filter(x=>x.tag.toLowerCase().includes(category)),[current,category])
  const add = item => {setCart(old=>{const found=old.find(x=>x.name===item.name);return found?old.map(x=>x.name===item.name?{...x,qty:x.qty+1}:x):[...old,{...item,qty:1}]});setNotice(`${item.name} added to your bag`);setTimeout(()=>setNotice(''),1800)}
  const change = (name,delta)=>setCart(old=>old.map(x=>x.name===name?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0))
  const next = ()=>{if(page>=menu.length-1)return;setTurnDirection('forward');setPage(p=>Math.min(menu.length-1,p+1));setCategory('all')}
  const prev = ()=>{if(page<=0)return;setTurnDirection('backward');setPage(p=>Math.max(0,p-1));setCategory('all')}
  const handleTouchStart = e => { touchStartX.current = e.changedTouches[0].clientX }
  const handleTouchEnd = e => {
    if(touchStartX.current===null)return
    const distance=e.changedTouches[0].clientX-touchStartX.current
    touchStartX.current=null
    if(Math.abs(distance)>55){if(distance<0)next();else prev()}
  }
  return <div className="site-shell">
    <div className="grain" />
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><Utensils size={17}/></span><span>VELVET <i>TABLE</i></span></a><nav><a href="#menu">The menu</a><a href="#story">Our story</a><a href="#visit">Find us</a></nav><button className="bag-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/><span>Your bag</span><b>{count}</b></button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="overline"><span/> AN EVENING, WELL SPENT <span/></div><h1>A menu worth<br/><em>turning pages</em> for.</h1><p>Seasonal plates. Thoughtful pours. And the kind of moments that stay with you long after the last bite.</p><a className="text-link" href="#menu">Explore our menu <ArrowRight size={16}/></a><div className="hero-meta"><span><MapPin size={14}/> Bandra, Mumbai</span><span><Clock3 size={14}/> Open daily · 12 PM – 11 PM</span></div></div><div className="hero-visual"><div className="hero-photo"/><div className="photo-caption"><span>THE ART OF A GOOD MEAL</span><span>EST. 2024</span></div><div className="round-stamp"><span>MADE WITH</span><Sparkles size={18}/><span>HEART & SOUL</span></div></div></section>
      <section className="menu-section" id="menu"><div className="section-heading"><div><div className="overline dark"><span/> THE MENU <span/></div><h2>Take your <em>time.</em></h2></div><p>Turn a page. Find a favourite.<br/>There’s always something lovely.</p></div>
        <div className="book-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={()=>{touchStartX.current=null}} aria-label="Swipe left or right on the menu book to turn pages"><div className="book-shadow"/><div className={`book page-turn-${turnDirection}`} key={page}><div className="book-spine"/><div className="book-left"><div className="left-inner"><span className="small-kicker">A NOTE FROM OUR KITCHEN</span><div className="line-art">✳</div><h3>Good food<br/>brings us<br/><em>together.</em></h3><p>We cook with the seasons, source with care, and believe the best ingredient is always a little generosity.</p><div className="signature">With love, <span>— The Velvet team</span></div><div className="page-number">{String(page*2+1).padStart(2,'0')}</div></div></div>
          <div className="book-right"><div className="page-content"><div className="page-top"><span>{current.eyebrow}</span><span>VELVET TABLE</span></div><div className="page-title"><span className="tiny-flower">✳</span><h3>{current.title}</h3><p>{current.intro}</p></div><div className="filter-row"><span>OUR SELECTION</span><div>{['all','vegetarian','bestseller'].map(f=><button key={f} className={category===f?'active':''} onClick={()=>setCategory(f)}>{f==='all'?'All':f==='vegetarian'?'Veg':'Popular'}</button>)}</div></div><div className="dish-list">{filtered.map(item=><article className="dish" key={item.name}><img src={photo(item.img)} alt={item.name} onError={e=>{e.currentTarget.src=photo('photo-1546549032-9571cd6b27df')}}/><div className="dish-info"><div className="dish-name-row"><h4>{item.name}</h4><span className="dots"/><b>₹{item.price}</b></div><p>{item.desc}</p><span className="dish-tag">{item.tag}</span></div><button className="add-button" aria-label={`Add ${item.name}`} onClick={()=>add(item)}><Plus size={15}/></button></article>)}</div><div className="page-bottom"><span>PLEASE LET US KNOW ABOUT ANY ALLERGIES</span><span className="page-number">{String(page*2+2).padStart(2,'0')}</span></div></div></div></div></div>
        <div className="swipe-hint">SWIPE THE PAGE TO TURN <span>←</span><span>→</span></div><div className="book-controls"><button onClick={prev} disabled={page===0}><ArrowLeft size={16}/> Previous</button><div className="page-dots">{menu.map((m,i)=><button key={m.id} className={i===page?'selected':''} onClick={()=>{setPage(i);setCategory('all')}} aria-label={`Go to ${m.label}`}/>)}</div><span className="page-count">0{page+1} <i>/</i> 0{menu.length}</span><button onClick={next} disabled={page===menu.length-1}>Next page <ArrowRight size={16}/></button></div>
      </section>
      <section className="story" id="story"><div className="story-image"><img src={photo('photo-1414235077428-338989a2e8c0')} alt="Warm restaurant dining table"/><span>THE TABLE IS ALWAYS SET FOR YOU</span></div><div className="story-copy"><div className="overline dark"><span/> A LITTLE ABOUT US <span/></div><h2>More than a meal.<br/><em>A feeling.</em></h2><p>Velvet Table was born from a simple thought: a meal should feel like being welcomed in. Our kitchen celebrates honest ingredients, familiar comforts, and the joy of discovering something new.</p><p>Come as you are. Stay a little longer.</p><a className="text-link dark-link" href="#visit">Come say hello <ArrowRight size={16}/></a></div></section>
      <section className="visit" id="visit"><div><div className="overline"><span/> YOUR TABLE AWAITS <span/></div><h2>Shall we save<br/><em>you a seat?</em></h2><p>Good evenings begin with a good table. We’d love to have you.</p><a className="reserve-button" href="tel:+912240001234"><Phone size={16}/> Call to reserve</a></div><div className="visit-details"><div><MapPin/><span><b>Find us</b>12 Chapel Road, Bandra West<br/>Mumbai, Maharashtra 400050</span></div><div><Clock3/><span><b>Opening hours</b>Every day, 12:00 PM – 11:00 PM</span></div><div><Instagram/><span><b>Follow along</b>@velvettable.mumbai</span></div></div></section>
    </main><footer><a className="brand" href="#top"><span className="brand-mark"><Utensils size={16}/></span><span>VELVET <i>TABLE</i></span></a><span>MADE FOR THE LOVE OF GOOD FOOD.</span><span>© 2026 VELVET TABLE</span></footer>
    {notice&&<div className="toast"><ShoppingBag size={15}/>{notice}</div>}
    {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="small-kicker">A LITTLE SOMETHING FOR YOU</span><h3>Your bag <em>({count})</em></h3></div><button className="icon-button" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={34}/><h4>Your bag is waiting.</h4><p>Add a dish or two from our menu and they’ll show up here.</p><button onClick={()=>setCartOpen(false)}>Back to the menu <ArrowRight size={15}/></button></div>:<><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.name}><img src={photo(item.img)} alt=""/><div className="cart-item-info"><b>{item.name}</b><span>₹{item.price}</span><div className="qty"><button onClick={()=>change(item.name,-1)}><Minus size={12}/></button><span>{item.qty}</span><button onClick={()=>change(item.name,1)}><Plus size={12}/></button></div></div><strong>₹{item.qty*item.price}</strong></div>)}</div><div className="cart-total"><span>Subtotal</span><b>₹{total.toLocaleString('en-IN')}</b></div><p className="cart-note">Taxes and any applicable service charges are calculated at the restaurant.</p><button className="checkout" onClick={()=>{setNotice('Your selection is ready — please call us to confirm');setCartOpen(false);setTimeout(()=>setNotice(''),2600)}}>Confirm selection <ArrowRight size={16}/></button></>}</aside></div>}
  </div>
}
export default App
