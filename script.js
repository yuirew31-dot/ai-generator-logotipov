document.addEventListener('DOMContentLoaded',function(){
    var nav=document.querySelector('.navbar');
    window.addEventListener('scroll',function(){
        nav.style.boxShadow=window.scrollY>50?'0 2px 10px rgba(0,0,0,0.1)':'none';
    });
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
        a.addEventListener('click',function(e){
            e.preventDefault();
            var t=document.querySelector(this.getAttribute('href'));
            if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
        });
    });
    var obs=new IntersectionObserver(function(entries){
        entries.forEach(function(e){
            if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)'}
        });
    },{threshold:0.1});
    document.querySelectorAll('.feature-card,.faq-item').forEach(function(el){
        el.style.opacity='0';el.style.transform='translateY(20px)';el.style.transition='opacity .5s,transform .5s';
        obs.observe(el);
    });
});

function generateLogo(){
    var name=document.getElementById('company-name').value.trim();
    if(!name){alert('Введите название компании');return}
    var canvas=document.getElementById('logo-canvas');
    var ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,400,400);
    var colors=['#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4'];
    var bg=colors[Math.floor(Math.random()*colors.length)];
    ctx.fillStyle=bg;
    ctx.beginPath();ctx.arc(200,200,180,0,Math.PI*2);ctx.fill();
    var initials=name.split(' ').map(function(w){return w[0]}).join('').substring(0,2).toUpperCase();
    ctx.fillStyle='#fff';ctx.font='bold 100px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(initials,200,180);
    ctx.font='bold 28px Arial';ctx.fillText(name.substring(0,20),200,260);
    document.getElementById('logo-result').style.display='block';
}

function downloadLogo(fmt){
    var canvas=document.getElementById('logo-canvas');
    if(fmt==='png'){
        var a=document.createElement('a');a.download='logo.png';a.href=canvas.toDataURL('image/png');a.click();
    }else{
        var name=document.getElementById('company-name').value||'logo';
        var svg='<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><circle cx="200" cy="200" r="180" fill="#6366f1"/><text x="200" y="180" text-anchor="middle" fill="white" font-size="100" font-weight="bold" font-family="Arial">'+name.split(' ').map(function(w){return w[0]}).join('').substring(0,2).toUpperCase()+'</text><text x="200" y="260" text-anchor="middle" fill="white" font-size="28" font-weight="bold" font-family="Arial">'+name.substring(0,20)+'</text></svg>';
        var blob=new Blob([svg],{type:'image/svg+xml'});
        var a=document.createElement('a');a.download='logo.svg';a.href=URL.createObjectURL(blob);a.click();
    }
}