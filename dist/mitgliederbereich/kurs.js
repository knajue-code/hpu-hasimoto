(() => {
  const $ = id => document.getElementById(id)
  const form = $('login').querySelector('form')
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  let modules, pages, expiry, generation=0
  async function request(action,password) {
    const response=await fetch('/.netlify/functions/mitglieder',{
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({action,password}),cache:'no-store'
    })
    if(response.status===401) return null
    if(!response.ok) throw Error()
    return response.json()
  }
  function lock(message='') {
    generation++
    clearTimeout(expiry)
    modules=pages=null
    $('lesson').replaceChildren()
    $('room').hidden=true
    $('login').hidden=false
    $('error').textContent=message
    form.reset()
    setVisible(false)
  }
  function render(focus=true) {
    if(!modules) return
    const index=pages.findIndex(item=>item.href===location.hash)
    const page=pages[index]
    $('lesson').innerHTML=page ? detail(page,index) : overview()
    if (page?.item.versions) {
      const buttons = $('versions').querySelectorAll('button')
      buttons.forEach((button,k)=>button.onclick=()=>{
        if(button.getAttribute('aria-pressed')==='true') return
        const version=page.item.versions[k]
        const base='https://drive.google.com/file/d/'+version.id
        const frame=$('lesson').querySelector('iframe')
        frame.title=page.item.title+' – '+version.label
        frame.src=base+'/preview'
        $('download-trip').href=downloadUrl(version.id)
        $('download-trip').textContent=version.label+' herunterladen'
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
      })
    }
    if ($('retry')) $('retry').onclick=()=>{
      const frame=$('lesson').querySelector('iframe')
      frame.replaceWith(frame.cloneNode(false))
    }
    const heading=$('lesson').querySelector('h1')
    document.title=heading.textContent+' | HPU & Hashimoto Mentoring'
    if(focus) {
      heading.focus({preventScroll:true})
      window.scrollTo({top:0,behavior:'instant'})
    }
  }
  const route=(i,j)=>'#kurs-'+i+'-'+j
  function overview() {
    return `<div class="intro"><p class="eyebrow">HPU &amp; Hashimoto Mentoring</p>
      <h1 tabindex="-1">Mitgliederbereich</h1><p>Willkommen im Kurs! Starte mit der Begrüßung oder wähle direkt dein Modul.</p></div>
      <div class="tiles">${modules.map((m,i)=>`<a href="${route(i,0)}" class="tile">
      ${m.image ? `<img src="/assets/${m.image}" alt="" loading="${i<3?'eager':'lazy'}">` : ''}
      <div><p class="eyebrow">${i>0&&i<9?m.label:i===0?'Einstieg':'Ergänzung'}</p>
      <h2>${escape(m.title)}</h2><span>${i===0?'Starte hier':'Zum Inhalt'} <b aria-hidden="true">→</b></span></div></a>`).join('')}</div>`
  }
  const downloadUrl=id=>'https://drive.google.com/uc?export=download&id='+encodeURIComponent(id)
  function detail({i,item},index) {
    const m=modules[i]
    const video=item.versions?.[0]?.id || item.video
    const videoTitle=item.versions ? item.title+' – '+item.versions[0].label : item.title
    const nav=modules.map((group,k)=>`<details ${k===i?'open':''}>
      <summary>${escape(group.label)}${k>0&&k<9?' · '+escape(group.title):''}</summary>
      ${group.lessons.map((l,j)=>`<a href="${route(k,j)}" ${location.hash===route(k,j)?'aria-current="page"':''}>${escape(l.title)}</a>`).join('')}</details>`).join('')
    const links=`<div class="pager">${index?`<a href="${pages[index-1].href}">← Vorherige</a>`:''}
      <a href="${pages[index+1]?.href||'#uebersicht'}">${pages[index+1]?'Nächste':'Zur Übersicht'} →</a></div>`
    return `<div class="layout"><aside><details id="chapters" ${matchMedia('(min-width: 901px)').matches?'open':''}>
      <summary>Kursmenü</summary><nav aria-label="Lektionen">${nav}</nav></details></aside>
      <article>${links}<p class="eyebrow">${escape(m.label)} · Lektion ${index+1} von ${pages.length}</p>
      <h1 tabindex="-1">${escape(item.heading || item.title)}</h1><p class="lesson-copy">${escape(item.text)}</p>
      ${item.versions?`<div id="versions" role="group" aria-label="Fassung der Entspannungsreise">${item.versions.map((v,k)=>`<button type="button" aria-pressed="${k===0}">${escape(v.label)}</button>`).join('')}</div>`:''}
      ${video?`<iframe title="${escape(videoTitle)}" src="https://drive.google.com/file/d/${video}/preview" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <div class="video-tools"><button type="button" id="retry">Video neu laden</button>
      ${item.versions?`<a class="button" id="download-trip" href="${downloadUrl(video)}" target="_blank" rel="noopener noreferrer">${escape(item.versions[0].label)} herunterladen</a>`:''}</div>`:
      m.image ? `<img class="banner" src="/assets/${m.image}" alt="">` : ''}
      ${item.clips ? `<div class="guest">
        ${item.paragraphs.map(text=>`<p>${escape(text)}</p>`).join('')}
        <p class="notice">${escape(item.notice)}</p>
        <p>${escape(item.bio)} <a href="${escape(item.link)}" target="_blank" rel="noopener noreferrer">${escape(item.linkLabel)}</a>.</p>
        <p>${escape(item.closing)}</p>
        <div class="clips">${item.clips.map(([id,label])=>`<figure>
          <iframe title="${escape(label)}" src="https://fast.wistia.net/embed/iframe/${id}?playerColor=99484f" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>
          <figcaption>${escape(label)}</figcaption></figure>`).join('')}</div>
      </div>` : ''}
      ${item.docs.length?`<div class="materials"><h2>Kursmaterialien</h2>
      ${item.docs.map(doc=>`<a href="https://drive.google.com/file/d/${doc.id}/view" target="_blank" rel="noopener noreferrer"><span>${escape(doc.label)}</span><strong>PDF öffnen ↗</strong></a>`).join('')}
      <small>Du kannst die PDFs in der Vorschau herunterladen.</small></div>`:''}
      ${links}</article></div>`
  }
  async function access(password) {
    const id=++generation
    try {
      const result=await request(password===undefined?'session':'login',password)
      if(id!==generation) return
      if(!result){if(password!==undefined){$('error').textContent='Das Passwort stimmt nicht. Bitte versuche es erneut.';$('pw').select()}return}
      modules=result.course
      pages=modules.flatMap((m,i)=>m.lessons.map((item,j)=>({i,item,href:route(i,j)})))
      form.reset()
      $('login').hidden=true
      $('room').hidden=false
      clearTimeout(expiry)
      expiry=setTimeout(()=>lock('Bitte melde dich erneut an.'),Math.max(0,result.expires*1000-Date.now()))
      render(password!==undefined)
    } catch {
      if(id===generation) lock('Der Kurszugang ist gerade nicht erreichbar. Bitte versuche es später erneut.')
    }
  }
  function setVisible(visible) {
    $('pw').type=visible?'text':'password'
    const label=visible?'Passwort verbergen':'Passwort anzeigen'
    $('reveal').setAttribute('aria-label',label)
    $('reveal').title=label
  }
  $('reveal').onclick=()=>setVisible($('pw').type==='password')
  form.onsubmit=event=>{event.preventDefault();access($('pw').value)}
  $('leave').onclick=async()=>{
    lock()
    history.replaceState(null,'',location.pathname)
    document.title='Mitgliederbereich | HPU & Hashimoto Mentoring'
    try { await request('logout') } catch { $('error').textContent='Abmeldung nicht bestätigt. Bitte lösche die Website-Daten auf gemeinsam genutzten Geräten.' }
  }
  window.addEventListener('hashchange',()=>render())
  window.addEventListener('pagehide',()=>lock())
  window.addEventListener('pageshow',e=>{if(e.persisted)access()})
  access()
})()
