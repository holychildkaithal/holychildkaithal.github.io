# Holy Child Public School Website: Guide

This guide explains how to put the website online **for free** and how to **update it later** using the admin panel. You don't need any coding.

---

## What you are using (all free)

| Part | Service | Cost |
|---|---|---|
| Website hosting | **GitHub Pages** | Free, no ads, HTTPS included |
| Admin panel | **Sveltia CMS** (at `/admin`) | Free, open source |
| Enquiry form | **Google Form** (answers saved in a Google Sheet) plus **WhatsApp** / email | Free |
| Fee payment | **UPI** QR code and "Pay with UPI App" button: money goes straight to the school's bank | Free, no charges |
| Map | Google Maps embed | Free |

The only optional cost is a custom domain like `holychildkaithal.in` (about ₹500–1,000 a year). Without one, the recommended free address is **`https://holychildkaithal.github.io`**.

---

## Part 1: Put the website online (one time, about 20 minutes)

### 1. Create a GitHub account for the school
Go to <https://github.com/signup> and sign up (free) using the **school's Gmail**.
Choose the username **`holychildkaithal`**, which becomes part of the website address.

### 2. Create a repository (a folder that holds the website)
1. Click **+** (top right) → **New repository**.
2. Repository name: **`holychildkaithal.github.io`** (exactly the username + `.github.io`).
   This gives the short address `https://holychildkaithal.github.io`.
3. Choose **Public**. GitHub Pages is free only for public repositories. That's fine, because a school website is public anyway.
4. Click **Create repository**.

### 3. Check the admin settings
`admin/config.yml` is already set for the names above:
```
repo: holychildkaithal/holychildkaithal.github.io
```
**Only if you used a different username or repository name**, open the file in Notepad and change this line to `your-username/your-repository-name`.

### 4. Upload the website files
1. In your new repository, click **uploading an existing file**.
2. Open the website folder on your computer, select **everything inside it** (`index.html`, `admin`, `css`, `data`, `images`, `js`, `GUIDE.md`) and drag it into the browser.
   - Windows hides `.nojekyll`. That's okay; you can skip it.
3. Click **Commit changes**.

### 5. Turn on GitHub Pages
1. In the repository, go to **Settings** → **Pages**.
2. Under **Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, folder = **/ (root)** → **Save**.
3. Wait 1–2 minutes and refresh. You'll see: *"Your site is live at https://holychildkaithal.github.io/"*.

🎉 The website is now online. Share this link.

---

## Part 2: Using the admin panel (to change info, add notices, upload photos)

### First time only: create a login token
The admin panel signs in with a GitHub **token** (a special password just for this website).

1. Go to <https://github.com/settings/personal-access-tokens/new> (GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token).
2. Token name: `school website admin`
3. Expiration: choose the longest available (you can make a new one when it expires).
4. Repository access: **Only select repositories** → pick `holychildkaithal.github.io`.
5. Permissions → Repository permissions → **Contents: Read and write**.
6. Click **Generate token** and **copy it** (it is shown only once). Keep it somewhere safe, such as your phone's notes or a password manager. **Never share it publicly.**

### Open the admin panel
1. Go to **`https://holychildkaithal.github.io/admin/`**
2. Click **Sign In Using Access Token** (not "Sign In with GitHub"), paste the token, and sign in.
3. The browser remembers you, so next time it opens directly.

### What you can edit

| In admin panel | What it changes |
|---|---|
| **School Info & Home Page** | **"Admissions Open" badge on/off**, name, phone, email, address, timings, logo, banner text and photo, scrolling announcement, About, Vision/Mission, Principal's message and photo, "Why Choose Us" cards, numbers strip, social links |
| **Academics** | School levels (Pre-Primary, Primary…), subjects |
| **Admissions & Fees** | Admission steps, documents list, **fee table** |
| **Notices & News** | **Add** a notice with *Add Notice*, **edit** one by clicking it, **delete** one with its trash/⋮ button, then **Save**. Attach PDFs (date sheets, circulars). Notices from the last 15 days show a red **NEW** badge |
| **Photo Gallery** | Upload photos with captions (big phone photos are shrunk automatically) |
| **Staff / Faculty** | Teachers' names, roles, qualifications, photos |
| **Extra Sections** | Add new sections whenever needed, such as *Science Exhibition*, *Sports Day*, *Annual Function* or *Results*. Each one has a title, text, photos, an optional button or PDF, a position on the page, a background colour and an option to add it to the top menu. Turn off **Show on website** to hide one without deleting it |

### How to make a change
1. Click a section, edit the text or upload a photo.
2. Click **Save**.
3. Wait **about 1–2 minutes**, then refresh the website. The change is live.

It also works on a **mobile phone** browser, so photos can be uploaded straight from the phone at school events.

### Tips
- **Paragraphs:** in long text boxes, leave an empty line between paragraphs.
- **Empty = hidden:** if you leave "Year Established", "Board / Affiliation" or the "Numbers Strip" empty, they simply don't appear.
- **Mistake?** Every save is kept in history. In GitHub, open the file → **History** to see or restore older versions.

---

## Part 2b: Turn on online fee payment (UPI)

The **"Pay Fees"** section appears on the website **only after you enter the school's UPI ID**. Until then it stays hidden.

1. Get the school's UPI ID from the bank or the UPI app on the school's account (for example `holychild@sbi`).
   - A **business / merchant UPI ID** (from the bank, or apps like PhonePe Business, Paytm for Business or GPay for Business) works best. Some apps limit "tap to pay" links to personal UPI IDs, but **scanning the QR always works**.
   - Use only the **school's own account**.
2. Admin panel → **School Info & Home Page** → **Online Fee Payment (UPI)**:
   - **School's UPI ID**: paste it
   - **Name shown in UPI apps**: the account holder's name
   - *(Optional)* upload the school's printed UPI QR image as a backup
3. Save. After 1–2 minutes, "Pay Fees" appears in the menu.

**How parents pay:** they enter the student's name, class and amount, and the site makes a QR code with the amount already filled in. On a phone, parents can tap **Pay with UPI App** instead. After paying, they tap **Send Payment Screenshot**, which opens WhatsApp with the details ready.

**Before announcing it:** make a test payment of ₹1 yourself and check that it reaches the school's account and shows the right name.

> Never put the bank account number, IFSC, passwords or UPI PIN on the website. The UPI ID alone is safe to share.

---

## Part 2c: Turn on the Google Form for enquiries

Every enquiry gets saved in a Google Sheet, so nothing gets lost.

1. Sign in to the **school's Gmail** and open <https://forms.google.com> → **Blank form**.
2. Title: *Admission Enquiry – Holy Child Public School*. Add these questions:
   | Question | Type | Required |
   |---|---|---|
   | Parent's Name | Short answer | Yes |
   | Phone Number | Short answer | Yes |
   | Child's Name | Short answer | No |
   | Admission For Class | Dropdown: Nursery, LKG, UKG, Class I … Class X | Yes |
   | Your Question / Message | Paragraph | No |
3. **Responses** tab → **Link to Sheets** (creates the Google Sheet).
   Click the **⋮** menu there → **Get email notifications for new responses**.
4. Click **Send** → the **link (🔗)** icon → **Copy**.
5. Admin panel → **School Info & Home Page** → **Google Form for Enquiries** → paste the link → Save.

The enquiry section then shows two tabs: **Online Form** (opens first) and **WhatsApp / Email**.
To remove the form, just clear the link.

---

## Part 3 (optional): Custom domain like `holychildkaithal.in`
1. Buy the domain from any registrar (GoDaddy, Hostinger, BigRock, Namecheap…), ideally in the school's name.
2. In GitHub → repository **Settings → Pages → Custom domain**, type the domain and save.
3. In the registrar's DNS settings, follow GitHub's instructions: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>
4. Tick **Enforce HTTPS** once it becomes available.

## Part 4 (optional): Show up on Google
1. Create or claim the school on **Google Business Profile** (<https://business.google.com>) and add the website link. This is the biggest help for people searching "school in Kaithal".
2. Add the site to **Google Search Console** (<https://search.google.com/search-console>).

---

## Previewing on your own computer (optional)
The site loads its content from the `data` files, so double-clicking `index.html` won't show the content. Instead, open PowerShell in the website folder and run:
```
python -m http.server 8000
```
Then open <http://localhost:8000> in your browser. Press `Ctrl + C` to stop.

## File map (for reference)
```
index.html          The website page
css/style.css       Colours and design
js/main.js          Puts the content on the page
data/*.json         All the content (edited by the admin panel)
images/logo.svg     Temporary logo. Replace it with the real school logo from the admin panel
images/uploads/     Photos uploaded through the admin panel
admin/              The admin panel
```

## Before sharing the website: please check these
Some details were written as samples. Please confirm or correct them in the admin panel:
- [ ] School and office timings (currently 8:00 AM – 2:00 PM / 3:00 PM)
- [ ] Board / affiliation and year established (currently hidden)
- [ ] Fee table (currently says "Contact office")
- [ ] Documents required for admission
- [ ] "Why Choose Us" points and the Principal's message (ask the Principal to approve them)
- [ ] Replace the temporary logo with the real one
- [ ] Enter the school's UPI ID and make a ₹1 test payment
- [ ] Create the Google Form and paste its link
