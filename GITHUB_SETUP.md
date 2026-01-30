# 🚀 Udhëzime për GitHub Push

## Hapi 1: Krijo një GitHub Repository

1. Shko te [github.com](https://github.com)
2. Kliko butonin **"New"** ose **"+"** → **"New repository"**
3. Emëro repository: `coachflow-landing` (ose emri që dëshiron)
4. Mos selekto "Initialize with README" (sepse ne e kemi tashmë)
5. Kliko **"Create repository"**

---

## Hapi 2: Hap Terminal në Projektin Tënd

**Windows (në VS Code):**
- Shtyp `Ctrl + ` ` (backtick) për të hapur terminal
- Ose: Terminal → New Terminal

**Mac:**
- Shtyp `Cmd + ` ` (backtick)
- Ose: Terminal → New Terminal

---

## Hapi 3: Ekzekuto Komandat (në terminal)

### 1. Inicializo Git
```bash
git init
```

### 2. Shto të gjithë files
```bash
git add .
```

### 3. Bëj commit
```bash
git commit -m "Initial commit: CoachFlow landing page"
```

### 4. Lidhe me GitHub repository (zëvendëso USERNAME me GitHub username tëndin)
```bash
git remote add origin https://github.com/USERNAME/coachflow-landing.git
```

**SHËNIM:** GitHub-u do të të japë këtë link pas krijimit të repository. Kopjo atë link!

### 5. Push në GitHub
```bash
git branch -M main
git push -u origin main
```

---

## Hapi 4: Verifikimi

1. Rifresko faqen e GitHub repository
2. Duhet të shohësh të gjithë files (src/, package.json, etj.)
3. README.md duhet të shfaqet në faqen kryesore

---

## 🌐 Bonus: Deploy në Vercel (FALAS!)

### Hapi 1: Krijo Account në Vercel
1. Shko te [vercel.com](https://vercel.com)
2. Sign up me GitHub account

### Hapi 2: Import Project
1. Kliko **"Add New..."** → **"Project"**
2. Selekto **"Import Git Repository"**
3. Gjej `coachflow-landing` repository
4. Kliko **"Import"**

### Hapi 3: Configure & Deploy
1. **Framework Preset:** Vite
2. **Build Command:** `npm run build`
3. **Output Directory:** `dist`
4. Kliko **"Deploy"**

### Hapi 4: ✅ U be LIVE!
- Vercel do të të japë një link: `https://coachflow-landing.vercel.app`
- Projekti është online dhe i gatshëm për t'u treguar!

---

## 📝 Komanda të Dobishme Git

### Për ndryshime të reja:
```bash
git add .
git commit -m "Përshkrimi i ndryshimeve"
git push
```

### Për të parë statusin:
```bash
git status
```

### Për të parë historikun:
```bash
git log --oneline
```

---

## 🔧 Troubleshooting

### Problem: "git: command not found"
**Zgjidhja:** Instalo Git
- Windows: [git-scm.com/download/win](https://git-scm.com/download/win)
- Mac: `brew install git` (nëse ke Homebrew)

### Problem: "Permission denied"
**Zgjidhja:** Konfiguro Git credentials
```bash
git config --global user.name "Emri Yt"
git config --global user.email "email@example.com"
```

### Problem: "failed to push"
**Zgjidhja:** Pull ndryshimet më parë
```bash
git pull origin main --rebase
git push
```

---

## 🎉 Sukses!

Tani projekti yt është në GitHub dhe gati për:
- ✅ Portfolio në Upwork
- ✅ Të treguarit klientëve
- ✅ Deploy në Vercel/Netlify
- ✅ Collaboration me të tjerë

---

**Pyetje ose probleme? Let me know!** 🚀
