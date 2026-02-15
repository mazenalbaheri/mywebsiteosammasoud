const productsEl = document.getElementById('products')
const cartCountEl = document.getElementById('cartCount')
const toast = document.getElementById('toast')

const loginBtn = document.getElementById('loginBtn')
const registerBtn = document.getElementById('registerBtn')
const logoutBtn = document.getElementById('logoutBtn')
const authModal = document.getElementById('authModal')
const closeModal = document.getElementById('closeModal')
const loginForm = document.getElementById('loginForm')
const registerForm = document.getElementById('registerForm')
const showRegister = document.getElementById('showRegister')
const showLogin = document.getElementById('showLogin')
const userGreeting = document.getElementById('userGreeting')

const productModal = document.getElementById('productModal')
const closeProductModal = document.getElementById('closeProductModal')
const productImage = document.getElementById('productImage')
const productTitle = document.getElementById('productTitle')
const productPrice = document.getElementById('productPrice')
const productDesc = document.getElementById('productDesc')

const products = [
  {id:1,name:'iPhone 14 Pro',price:999,image:'images/iphone14.svg',desc:'شاشة Super Retina ومعالج قوي وكاميرا متقدمة.'},
  {id:2,name:'Samsung Galaxy S23',price:899,image:'images/samsung_s23.svg',desc:'شاشة ديناميكية وكاميرا عالية الدقة وأداء ممتاز.'},
  {id:3,name:'Google Pixel 7',price:699,image:'images/pixel7.svg',desc:'كاميرا ذكية وتجربة أندرويد أصلية.'},
  {id:4,name:'Xiaomi 13',price:549,image:'images/xiaomi13.svg',desc:'قيمة ممتازة مقابل السعر ومواصفات قوية.'},
  {id:5,name:'OnePlus 11',price:649,image:'images/oneplus11.svg',desc:'أداء فائق وشحن سريع.'},
  {id:6,name:'Huawei Mate',price:599,image:'images/huawei_mate.svg',desc:'كاميرا متطورة وتصميم متين.'},
]

let cartCount = Number(localStorage.getItem('cartCount') || 0)
cartCountEl.textContent = cartCount

function renderProducts(filter=''){
  productsEl.innerHTML = ''
  const list = products.filter(p => p.name.includes(filter) || p.desc.includes(filter))
  list.forEach(p=>{
    const card = document.createElement('div')
    card.className = 'card'

    const img = document.createElement('img')
    img.className = 'prod-img'
    img.dataset.id = p.id
    img.loading = 'lazy'
    img.alt = p.name
    img.src = p.image
    img.onerror = function(){
      this.onerror = null
      this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="%23f3f4f6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23999" font-size="20">صورة غير متاحة</text></svg>'
    }

    const title = document.createElement('h4')
    title.className = 'prod-title'
    title.dataset.id = p.id
    title.textContent = p.name

    const meta = document.createElement('div')
    meta.className = 'meta'

    const price = document.createElement('div')
    price.className = 'price'
    price.textContent = p.price + '$'

    const btn = document.createElement('button')
    btn.className = 'btn btn-add'
    btn.dataset.id = p.id
    btn.textContent = 'أضف إلى السلة'

    meta.appendChild(price)
    meta.appendChild(btn)

    card.appendChild(img)
    card.appendChild(title)
    card.appendChild(meta)

    productsEl.appendChild(card)
  })
}

function addToCart(id){
  const prod = products.find(p=>p.id===Number(id))
  cartCount++
  localStorage.setItem('cartCount', cartCount)
  cartCountEl.textContent = cartCount
  showToast(`${prod.name} أضيفت إلى السلة`)
}

function showToast(text){
  if(!toast) return
  toast.textContent = text
  toast.classList.add('show')
  clearTimeout(toast._t)
  toast._t = setTimeout(()=>toast.classList.remove('show'),2500)
}

function openAuth(){ authModal.classList.remove('hidden') }
function closeAuth(){ authModal.classList.add('hidden') }

function openProductModal(p){
  productImage.src = p.image
  productTitle.textContent = p.name
  productPrice.textContent = p.price + '$'
  productDesc.textContent = p.desc || ''
  productModal.classList.remove('hidden')
}
function closeProduct(){ productModal.classList.add('hidden') }

function setUser(user){
  localStorage.setItem('currentUser', JSON.stringify(user))
  updateUserUI()
}

function showStore(){
  const landing = document.getElementById('landingAuth')
  const store = document.getElementById('storeView')
  if(landing) landing.classList.add('hidden')
  if(store) store.classList.remove('hidden')
}

function showLanding(){
  const landing = document.getElementById('landingAuth')
  const store = document.getElementById('storeView')
  if(landing) landing.classList.remove('hidden')
  if(store) store.classList.add('hidden')
}

function updateUserUI(){
  const raw = localStorage.getItem('currentUser')
  if(raw){
    const u = JSON.parse(raw)
    userGreeting.textContent = `مرحباً، ${u.name}`
    loginBtn.style.display = 'none'
    registerBtn.style.display = 'none'
    if(logoutBtn){ logoutBtn.style.display = ''; logoutBtn.classList.remove('hidden') }
  } else {
    userGreeting.textContent = ''
    loginBtn.style.display = ''
    registerBtn.style.display = ''
    if(logoutBtn){ logoutBtn.style.display = 'none'; logoutBtn.classList.add('hidden') }
  }
}

function registerUser(e){
  e.preventDefault()
  const name = document.getElementById('regName').value.trim()
  const email = document.getElementById('regEmail').value.trim()
  const pass = document.getElementById('regPassword').value
  if(!name||!email||!pass) return showToast('اكمل الحقول')
  const users = JSON.parse(localStorage.getItem('users')||'[]')
  if(users.find(u=>u.email===email)) return showToast('المستخدم موجود بالفعل')
  users.push({name,email,password:pass})
  localStorage.setItem('users', JSON.stringify(users))
  setUser({name,email})
  showToast('تم إنشاء الحساب')
  closeAuth()
  showStore()
}

function loginUser(e){
  e.preventDefault()
  const email = document.getElementById('loginEmail').value.trim()
  const pass = document.getElementById('loginPassword').value
  const users = JSON.parse(localStorage.getItem('users')||'[]')
  const u = users.find(x=>x.email===email && x.password===pass)
  if(!u) return showToast('بيانات خاطئة')
  setUser({name:u.name,email:u.email})
  showToast('تم تسجيل الدخول')
  closeAuth()
  showStore()
}

function logoutUser(){
  localStorage.removeItem('currentUser')
  showToast('تم تسجيل الخروج')
  updateUserUI()
  showLanding()
}

// login from landing form
const landingLoginForm = document.getElementById('landingLoginForm')
const landingEmail = document.getElementById('landingEmail')
const landingPassword = document.getElementById('landingPassword')
const landingShowRegister = document.getElementById('landingShowRegister')

function loginFromLanding(e){
  e.preventDefault()
  const email = landingEmail.value.trim()
  const pass = landingPassword.value
  const users = JSON.parse(localStorage.getItem('users')||'[]')
  const u = users.find(x=>x.email===email && x.password===pass)
  if(!u) return showToast('بيانات خاطئة')
  setUser({name:u.name,email:u.email})
  showToast('تم تسجيل الدخول')
  showStore()
}

if(landingLoginForm) landingLoginForm.addEventListener('submit', loginFromLanding)
if(landingShowRegister) landingShowRegister.addEventListener('click',(e)=>{ e.preventDefault(); registerForm.classList.remove('hidden'); loginForm.classList.add('hidden'); openAuth() })

document.addEventListener('click', (e)=>{
  const id = e.target.dataset.id
  if(e.target.classList.contains('btn-add')) addToCart(id)
  if(e.target.classList.contains('prod-img') || e.target.classList.contains('prod-title')){
    const p = products.find(x=>x.id===Number(id))
    if(p) openProductModal(p)
  }
})

loginBtn && loginBtn.addEventListener('click', ()=>{ loginForm.classList.remove('hidden'); registerForm.classList.add('hidden'); openAuth() })
registerBtn && registerBtn.addEventListener('click', ()=>{ registerForm.classList.remove('hidden'); loginForm.classList.add('hidden'); openAuth() })
logoutBtn && logoutBtn.addEventListener('click', logoutUser)
closeModal && closeModal.addEventListener('click', closeAuth)
closeProductModal && closeProductModal.addEventListener('click', closeProduct)

showRegister && showRegister.addEventListener('click',(e)=>{ e.preventDefault(); registerForm.classList.remove('hidden'); loginForm.classList.add('hidden') })
showLogin && showLogin.addEventListener('click',(e)=>{ e.preventDefault(); loginForm.classList.remove('hidden'); registerForm.classList.add('hidden') })

loginForm && loginForm.addEventListener('submit', loginUser)
registerForm && registerForm.addEventListener('submit', registerUser)

document.addEventListener('DOMContentLoaded',()=>{
  renderProducts()
  updateUserUI()
  const current = localStorage.getItem('currentUser')
  if(current) showStore()
  else showLanding()
})
