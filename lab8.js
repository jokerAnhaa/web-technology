const product = [
    {
        id: 0,
        image: 'img/uran.jpg',
        title: 'Уран зохиол',
        price: 120,
        desc: 'Монгол уран зохиолын шилдэг бүтээлүүдийг багтаасан энэхүү ном нь уншигчдад гүн гүнзгий мэдрэмж, сэтгэгдлийг төрүүлнэ. Уран зохиолын дээд зэргийн бүтээл.'
    },
    {
        id: 1,
        image: 'img/c.jpg',
        title: 'Си хэл',
        price: 110,
        desc: 'Програмчлалын Си хэлний үндсэн ойлголтуудыг дэлгэрэнгүй тайлбарласан сурах бичиг. Жишээ бодлогууд болон дасгал ажлуудтай.'
    },
    {
        id: 2,
        image: 'img/data.jpg',
        title: 'Өгөгдлийн сан',
        price: 60,
        desc: 'SQL хэл болон өгөгдлийн сангийн удирдлагын тухай дэлгэрэнгүй гарын авлага. MySQL, PHP хэлний жишээнүүдтэй.'
    },
    {
        id: 3,
        image: 'img/alg.jpg',
        title: 'Алгоритм',
        price: 150,
        desc: 'Алгоритм ба програмчлалын үндсэн ойлголтуудыг тайлбарласан ном. Өгөгдлийн бүтэц, эрэмбэлэлт, хайлтын алгоритмуудыг багтаасан.'
    },
];

const categories = [...new Set(product.map((item)=>
    {return item}))]
let i=0;
document.getElementById('root').innerHTML = categories.map((item)=>{
    var {image, title, price} = item;
    return(
        `<div class='box' onclick='showBookDetail(${item.id})'>
            <div class='img-box'>
                <img class='images' src=${image}></img>
            </div>
            <div class='bottom'>
                <p> ${title}</p>
                <h2>₮ ${price}.00</h2>`+
                "<button onclick='event.stopPropagation(); addtocart("+(i++)+")'>Сагсанд нэмэх</button>"+
            `</div>
        </div>`
    )
}).join('')

var cart=[];
function addtocart(a){
    cart.push({...categories[a]});
    displaycart();
}
function displaycart(a) {
    let j=0, total=0;
    document.getElementById("count").innerHTML=cart.length;
    if (cart.length==0) {
        document.getElementById('cartItem').innerHTML="Сагс хоосон байна";
        document.getElementById('total').innerHTML="₮ "+0+".00";
    }
    else{
        document.getElementById('cartItem').innerHTML=cart.map((items)=>{
            var {image, title, price} = items;
            total=total+price;
            document.getElementById("total").innerHTML="₮"+total+".00";
            return(
                `<div class='cart-item'>
                    <div class='row-img'>
                        <img class='rowimg' src=${image}>
                    </div>
                    <p style='font-size:12px'>${title}</p>
                    <h2 style='font-size: 15px;'> ₮ ${price}. 00</h2>`+
                    "<li class='fa-solid fa-trash' onclick='delElement("+ (j++) +")'></li></div>"
            );
        }).join('');
    }
}

function delElement(a){
    cart.splice(a,1);
    displaycart();
}

function clearCart(){
    cart = [];
    displaycart();
}

function payCart(){
    if(cart.length === 0) return;
    let total = 0;
    cart.forEach(function(item){
        total += item.price;
    });
    document.getElementById('paymentTotal').innerHTML = "Нийт дүн: ₮" + total + ".00";
    document.getElementById('paymentModal').classList.add('active');
    cart = [];
    displaycart();
}

function closePaymentModal(e){
    if(e.target === document.getElementById('paymentModal')){
        document.getElementById('paymentModal').classList.remove('active');
    }
}

function closePaymentModalBtn(){
    document.getElementById('paymentModal').classList.remove('active');
}

function showBookDetail(id){
    var book = product.find(function(item){ return item.id === id; });
    if(!book) return;
    document.getElementById('modalImage').src = book.image;
    document.getElementById('modalTitle').innerHTML = book.title;
    document.getElementById('modalPrice').innerHTML = "₮ " + book.price + ".00";
    document.getElementById('modalDesc').innerHTML = book.desc;
    document.getElementById('modalAddBtn').setAttribute('onclick', 'addtocart(' + id + '); closeBookModal()');
    document.getElementById('bookModal').classList.add('active');
}

function closeModal(e){
    if(e.target === document.getElementById('bookModal')){
        document.getElementById('bookModal').classList.remove('active');
    }
}

function closeBookModal(){
    document.getElementById('bookModal').classList.remove('active');
}
