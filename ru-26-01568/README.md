# Web Development Practical Assignment

**Rungta International Skills University, Bhilai**  
**School of Computer Science and Engineering**

| Details | Information |
| --- | --- |
| Course | Web Development: HTML, CSS, and JavaScript |
| Course Code | RU-100-01-00002-V2 |
| Maximum Marks | 10 |
| Student Name | Moksh Jalendra |
| Roll Number | ru-26-01568 |

## Repository Structure

```text
ru-26-01568/
├── README.md
├── Unit-1/
│   ├── index.html
│   └── Output_Screenshot.png
├── Unit-2/
│   ├── index.html
│   ├── style.css
│   └── Output_Screenshot.png
├── Unit-3/
│   ├── index.html
│   ├── style.css
│   └── Output_Screenshot.png
├── Unit-4/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Output_Screenshot.png
└── Unit-5/
    ├── index.html
    ├── style.css
    └── Output_Screenshot.png
```

## Practicals

### Unit 1 - HTML Fundamentals
Personal profile webpage containing a title, main heading, profile description, educational qualifications, HTML5 document structure, an HTML comment, and bold, italic, and underline formatting.

### Unit 2 - HTML5 Web Page Development
Online event registration page for a college tech/cultural event. The form includes required participant, email, phone, and date-of-birth fields, event category selection, terms acceptance, submit, and reset controls.

### Unit 3 - CSS
Responsive student information card for Moksh Jalendra. It displays the student's photograph, roll number, and course details and demonstrates the CSS box model, Flexbox/Grid layout, hover styling, custom fonts, and a mobile media query.

### Unit 4 - JavaScript Fundamentals
Interactive simple calculator with two number inputs and separate addition, subtraction, multiplication, and division functions. It validates input, prevents division by zero, uses button `addEventListener` handlers, and updates the result through the DOM.

### Unit 5 - Web Hosting and Deployment
Responsive personal portfolio with a navigation bar and About Me, Education, Skills, and Contact sections. The Unit-5 directory can be deployed directly through GitHub Pages.

## Run the Practicals

Open each `Unit-X/index.html` file in a browser. For a local server, open a terminal in the `ru-26-01568` folder and run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/Unit-1/`, `.../Unit-2/`, and the other unit URLs as needed.

## GitHub Submission

This project is being submitted to:

`https://github.com/moksh-jalendra/web-project-ru-26-01568.git`

The repository can be initialized and pushed with:

```powershell
cd C:\Users\moksh\OneDrive\Desktop\assingment\web\ru-26-01568
git init
git add .
git commit -m "Complete Web Development practical assignment"
git branch -M main
git remote add origin https://github.com/moksh-jalendra/web-project-ru-26-01568.git
git push -u origin main
```

If the remote has already been configured, update it with:

```powershell
git remote set-url origin https://github.com/moksh-jalendra/web-project-ru-26-01568.git
```

## GitHub Pages

Unit-5 can be published from the repository:

1. Open the repository on GitHub.
2. Go to **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. After deployment, open:
   `https://moksh-jalendra.github.io/web-project-ru-26-01568/ru-26-01568/Unit-5/`
6. Test the published page on desktop and mobile.

## Submission Checklist

- [ ] One practical completed for each of Units 1-5
- [ ] Required HTML, CSS, and JavaScript files included
- [ ] Browser execution screenshot included in every Unit folder
- [ ] Repository is public
- [ ] GitHub repository link shared with the subject teacher
- [ ] Unit-5 tested after GitHub Pages deployment
