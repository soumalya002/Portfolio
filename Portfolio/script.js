function updateDateTime(){
  const now=new Date();
  document.getElementById("time").innerHTML=now.toLocaleTimeString();
  document.getElementById("date").innerHTML=now.toDateString();
}
setInterval(updateDateTime,1000);
updateDateTime();

const roles=["Software Engineer","Developer","AI Enthusiast"];
let i=0,j=0;
const typing=document.getElementById("typing");

function type(){
  if(j<roles[i].length){
    typing.innerHTML+=roles[i][j];
    j++;
    setTimeout(type,100);
  }else{
    setTimeout(()=>{
      typing.innerHTML="";
      j=0;
      i=(i+1)%roles.length;
      type();
    },1000);
  }
}
type();

document.addEventListener("mousemove",e=>{
  const cursor=document.querySelector(".cursor");
  cursor.style.top=e.clientY+"px";
  cursor.style.left=e.clientX+"px";
});

function revealSections(){
  document.querySelectorAll(".reveal").forEach(sec=>{
    if(sec.getBoundingClientRect().top < window.innerHeight - 100){
      sec.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

function filterProjects(category){
  document.querySelectorAll("#projectGrid .card").forEach(card=>{
    card.style.display=(category==="all"||card.dataset.category===category)?"block":"none";
  });
}

const modal=document.getElementById("modal");

const certs=["certificates/cert1.jpg","certificates/cert2.jpg"];
const certGrid=document.getElementById("certGrid");

certs.forEach(src=>{
  const img=document.createElement("img");
  img.src=src;
  img.classList.add("cert");

  img.onclick=()=>{
    modal.style.display="flex";
    modal.innerHTML=`<img src="${src}" style="max-width:80%">`;
  };

  certGrid.appendChild(img);
});

const blogs=["blogs/ai-in-election.md","blogs/blog2.md"];
const blogContainer=document.getElementById("blogContainer");

blogs.forEach(file=>{
  fetch(file)
  .then(res=>res.text())
  .then(md=>{
    const parts=md.split('---');
    let meta={},content=md;

    if(parts.length>2){
      const metaText=parts[1].trim();
      content=parts.slice(2).join('---');

      metaText.split('\n').forEach(line=>{
        let [k,v]=line.split(':');
        if(k && v) meta[k.trim()]=v.trim();
      });
    }

    const div=document.createElement("div");
    div.classList.add("card");

    div.innerHTML=`
      <img src="${meta.image}" class="blog-img">
      <h3>${meta.title}</h3>
      <p>${meta.description}</p>
      <button onclick="openBlog(\`${content.replace(/`/g,'\\`')}\`)">Read</button>
    `;

    blogContainer.appendChild(div);
  });
});

function openBlog(content){
  modal.style.display="flex";
  modal.innerHTML=`<div style="background:#fff;padding:20px;max-width:800px">${marked.parse(content)}</div>`;
}

document.getElementById("contact-form").addEventListener("submit",function(e){
  e.preventDefault();
  this.innerHTML="<h3 style='text-align:center'>Message Sent ✅</h3>";
});