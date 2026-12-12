// Applies the saved Light/Dark theme before the page draws (avoids a flash).
try{var t=localStorage.getItem('fsa_theme');if(t==='light'||t==='dark')document.documentElement.dataset.fsaTheme=t}catch(e){}
