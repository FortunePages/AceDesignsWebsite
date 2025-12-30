Netlify deployment guide (Binisaya / Cebuano)

Mga dali nga paagi para i-deploy ning static nga website:

1) Drag & Drop (pinakadali)
- I-zip ang folder sa project o i-open ang folder sa Finder.
- Adto sa https://app.netlify.com/drop ug i-drop ang inyong site folder (kinahanglan naa ang `index.html` sa root sa folder).
- I-publish dayon sa Netlify; ihatag niya ang site ug random nga ngalan. Pwede nimo i-setup ang custom domain ug SSL sa site settings.

2) Deploy gikan sa GitHub (girekomenda para sa automatic deploy ug CI/CD)
- Kung wala pa kay git repo, sulod sa project folder buhata ni:

```bash
git init
git add .
git commit -m "Initial site"
```

- Himua ang repo sa GitHub, dayon i-push ang lokal nga repo ngadto sa GitHub:

```bash
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

- Sa Netlify: Pilia ang "New site from Git" → pili-a ang GitHub → pilia ang imong repo → biyaan blank ang build command (kay static site ra) → set ang publish directory ngadto sa `.` → i-Deploy ang site.

3) Netlify CLI (para sa gusto mas advanced nga workflow)
- Install ang CLI:

```bash
npm install -g netlify-cli
```

- Login sa Netlify:

```bash
netlify login
```

- Sa project folder, i-init ang site aron makonek sa Netlify:

```bash
netlify init
```

- I-deploy sa production:

```bash
netlify deploy --prod
```

(Ang CLI mangutana kung asa ang publish directory — gamita `.` para niining project.)

Note bahin sa Forms
- Gibutang nako ang Netlify form attributes (`data-netlify="true"` ug ang hidden `form-name`) sa mga contact form para moabot diretso ang submissions sa Netlify Forms.
- Sa Netlify site settings makita nimo ang mga form submissions; pwede usab ka mag-setup og email notifications o forwarding ngadto sa imong email.

Custom domain ug SSL
- Sa Site settings → Domain management, i-add ang imong domain ug sundon ang DNS instructions nga ihatag.
- Ang Netlify mo-provide automatic Let's Encrypt SSL para sa imong site.

Sunod nga mga butang nga pwede nako buhaton para nimo
- Ako ang maghimo ug git repo ug i-push sa GitHub (kinahanglan ang imong GitHub repo URL o access token kung gusto nimo ako ang mag-push).
- Ako mag-guide nimo sa pag-connect sa repo sa Netlify ug pag-setup sa domain ug notifications.
- Pwede nako i-dugang ang Netlify Functions (serverless) kung gusto nimo nga ang mga image uploads ma-save sa server o gusto nimo naa tay back-end aron ma-store ang galleries.

Kung gusto nimo, ako na ang mag-init ug mag-push sa git repo — ihatag lang ang GitHub repo URL o sugot ko nga mag-setup. Unsay sunod nimong buhaton?
