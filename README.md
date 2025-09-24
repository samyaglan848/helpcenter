<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HELP CENTER</title>
    <link rel="stylesheet" href="help.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body>
  <style>
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    scroll-behavior: smooth;
}

body {
    align-items: center;
    overflow-x: hidden;
}

:root {
    --primary-color: #4C5FD5;
    --secondary-color: #000000;
    --background-color: #fff;
    --text-color: #323233;
    --transition: 0.3s;
}

.header {
    background-color: rgb(184, 181, 181);
    padding: 100px;
    text-align: center;
    margin-bottom: 100px;
}

.header h1 {
    color: var(--secondary-color);
    font-size: 70px;
}

.search-container {
    position: relative;
    width: 75%;
    height: 75px;
    margin: 25px auto 0;
    display: flex;
    justify-content: center;
}

.header input {
    width: 100%;
    padding: 25px;
    padding-right: 70px;
    font-size: 20px;
    outline: none;
    border: 1px solid var(--secondary-color);
    border-radius: 5px;
    border-right: none;
    transition: var(--transition);
}

.header button {
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
    width: 70px;
    border: 1px solid var(--secondary-color);
    border-left: none;
    outline: none;
    background-color: var(--background-color);
    color: var(--secondary-color);
    border-radius: 0 5px 5px 0;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.5s;
}

.header i {
    font-size: 25px;
    transition: var(--transition);
}

.header button i:hover {
    transform: scale(1.2);
}

.hover-effect {
    transition: all 0.3s ease;
}

.search-container:hover .hover-effect {
    border-color: #4C5FD5;
    color: #4C5FD5;
}

.services .serv {
    animation: fadeInUp 1s ease-in-out;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease, transform 0.3s ease;
    padding: 20px;
}

.services .serv {
    animation: bounceIn 1.2s ease-in-out;
}

@keyframes bounceIn {
    0% {
        opacity: 0;
        transform: scale(0.9);
    }
    50% {
        opacity: 0.5;
        transform: scale(1.05);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.services .serv:hover {
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
    transform: translateY(-10px);
}

.footer {
    animation: fadeInUp 1.2s ease-in-out;
    box-shadow: 0 -10px 20px rgba(0, 0, 0, 0.1);
}

.abstract .abp {
    animation: fadeIn 1.5s ease-in-out;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.abstract .abp:hover {
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
    transform: scale(1.05);
}

.part {
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.part:hover {
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    transform: translateY(-10px);
}

.services {
    margin: 60px auto;
    width: 80%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    justify-content: center;
    gap: 20px;
    padding: 0 100px;
}

.services .serv {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: fit-content;
    margin-bottom: 100px;
}

.services .serv>i {
    margin-right: 20px;
    font-size: 75px;
    color: var(--primary-color);
}

.services .serv .text {
    display: flex;
    justify-content: space-between;
    flex-direction: column;
}

.services .serv .text h2 {
    margin-bottom: 10px;
    font-weight: bold;
    font-size: 30px;
}

.services .serv .text p {
    color: var(--text-color);
    font-size: 20px;
    margin-bottom: 10px;
    line-height: 1.5;
}

.services .serv .text a {
    text-decoration: none;
    color: var(--text-color);
    font-size: 15px;
    font-weight: bold;
    transition: var(--transition);
}

.services .serv .text span {
    font-size: larger;
    margin-right: 10px;
}

.services .serv .text a:hover {
    color: var(--primary-color);
    text-decoration: underline;
}

.footer {
    background-color: var(--secondary-color);
    display: grid;
    padding: 40px 60px;
    height: 400px;
    grid-template-columns: repeat(5, 2fr) 2fr;
}

.footer .box {
    margin: 20px;
}

.footer .box h3 {
    color: var(--background-color);
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 30px;
}

.footer .box .links .contact {
    margin-bottom: 0;
    margin-top: 30px;
}

.footer .box .links a {
    display: block;
    text-decoration: none;
    color: var(--background-color);
    margin: 10px 0;
    transition: var(--transition);
}

.footer .box .links a:hover {
    color: var(--primary-color);
    text-decoration: underline;
}

.footer .box .links .email {
    margin-right: 10px;
    color: var(--background-color);
}

.footer .foot {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    flex-direction: column;
    text-align: center;
    margin-top: 20px;
    color: var(--background-color);
    font-size: 15px;
    margin-left: 100px;
}

.foot img {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    width: 40px;
    height: 40px;
}

.foot p {
    margin-top: 10px;
    font-size: 25px;
}

.abstract {
    display: none;
    grid-template-columns: repeat(2, 1fr);
    padding: 20vh;
    width: 90%;
    justify-content: space-between;
    gap: 10vh;
    position: relative;
}

.back-button {
    position: absolute;
    top: 20px;
    left: 20px;
    padding: 10px 20px;
    background-color: var(--primary-color);
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
    transition: var(--transition);
    z-index: 100;
}

.back-button:hover {
    background-color: #3a4bb8;
}

.abstract .ab {
    margin: 0px auto;
    width: 100%;
    display: flex;
    justify-content: start;
    flex-direction: column;
    align-content: center;
}

.abstract .ab h2 {
    font-size: 30px;
    margin-bottom: 40px;
}

.abstract .ab ul {
    margin-bottom: 20px;
}

.abstract .ab ul li {
    font-size: 20px;
    margin-bottom: 10px;
    color: var(--text-color);
}

.abstract .ab ul li a {
    text-decoration: none;
    color: var(--secondary-color);
    margin: 5px;
    transition: var(--transition);
}

.abstract .ab ul li a:hover {
    color: var(--primary-color);
    text-decoration: underline;
}

.abstract .abp {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
}

.abstract .abp h2 {
    text-align: center;
    font-size: 2.5rem;
    color: #2d3748;
    margin-bottom: 50px;
    position: relative;
    animation: fadeInDown 0.8s ease-out;
}

.abp h2::after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 2px;
}

.parts-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    margin-top: 40px;
}

.part {
    background: white;
    border-radius: 15px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.6s ease-out forwards;
    position: relative;
    overflow: hidden;
}

.part:nth-child(1) {
    animation-delay: 0.1s;
}

.part:nth-child(2) {
    animation-delay: 0.2s;
}

.part:nth-child(3) {
    animation-delay: 0.3s;
}

.part:nth-child(4) {
    animation-delay: 0.4s;
}

.part:nth-child(5) {
    animation-delay: 0.5s;
}

.part::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    transform: scaleX(0);
    transition: transform 0.3s ease;
}

.part:hover::before {
    transform: scaleX(1);
}

.part:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.part h4 {
    font-size: 1.4rem;
    color: #2d3748;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.part h4::before {
    content: '';
    width: 8px;
    height: 8px;
    background: linear-gradient(45deg, #667eea, #764ba2);
    border-radius: 50%;
    display: inline-block;
}

.part ul {
    list-style: none;
}

.part ul li {
    margin-bottom: 12px;
    transform: translateX(-10px);
    opacity: 0;
    animation: slideInLeft 0.5s ease-out forwards;
}

.part ul li:nth-child(1) {
    animation-delay: 0.6s;
}

.part ul li:nth-child(2) {
    animation-delay: 0.7s;
}

.part ul li:nth-child(3) {
    animation-delay: 0.8s;
}

.part ul li a {
    color: #4a5568;
    text-decoration: none;
    font-weight: 500;
    padding: 10px 15px;
    border-radius: 8px;
    display: block;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.part ul li a::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
    transition: left 0.6s ease;
}

.part ul li a:hover::before {
    left: 100%;
}

.part ul li a:hover {
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
    color: #667eea;
    transform: translateX(5px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
}

.part ul li a::after {
    content: '→';
    opacity: 0;
    margin-left: 10px;
    transition: opacity 0.3s ease;
}

.part ul li a:hover::after {
    opacity: 1;
}

/* Animations */
@keyframes fadeInDown {
    from {
        opacity: 0;
        transform: translateY(-30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* Responsive Design */
@media (max-width: 1200px) {
    .services {
        grid-template-columns: repeat(2, 1fr);
        margin: 20px auto;
    }
    .services .serv {
        flex-direction: column;
        align-items: center;
        text-align: center;
        width: fit-content;
    }
    .services .serv>i {
        margin: 0;
    }
    .serv h2 {
        font-size: 28px;
    }
    .footer {
        grid-template-columns: repeat(3, 1fr);
        height: auto;
        padding: 20px 40px;
    }
    .footer .box {
        margin: 10px;
    }
    .footer .foot {
        margin-left: 0;
        margin-top: 10px;
    }
    .abstract {
        grid-template-columns: 1fr;
        padding: 10vh 5vh;
    }
}

@media (max-width: 768px) {
    .header {
        padding: 50px;
    }
    .header h1 {
        font-size: 50px;
    }
    .search-container {
        width: 90%;
        height: 60px;
    }
    .header input {
        font-size: 16px;
        padding: 15px;
    }
    .header button {
        width: 60px;
    }
    .services {
        width: 100%;
        padding: 0 20px;
        grid-template-columns: 1fr;
    }
    .footer {
        grid-template-columns: repeat(2, 1fr);
        padding: 20px;
    }
}

@media (max-width: 480px) {
    .header h1 {
        font-size: 35px;
    }
    .search-container {
        width: 100%;
        height: 50px;
    }
    .header input {
        font-size: 14px;
        padding: 10px;
    }
    .header button {
        width: 50px;
    }
    .services .serv .text h2 {
        font-size: 24px;
    }
    .services .serv .text p {
        font-size: 16px;
    }
    .footer {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .footer .box {
        margin: 10px 0;
    }
    .footer .foot {
        margin: 0;
    }
}
  </style>
    <div class="header">
        <h1>How can we help ?</h1>
        <div class="search-container">
            <input type="text" placeholder="Search.." class="search-input hover-effect">
            <button type="submit" class="submit hover-effect"><i class="fa-solid fa-arrow-right submit-icon hover-effect"></i></button>
        </div>
    </div>
    <div class="services">
        <div class="serv">
            <i class="fa-solid fa-code-branch"></i>
            <div class="text">
                <h2>Using Abstract</h2>
                <p>Abstract lets you manage, version, and document your designs in one place.</p>
                <a href="#" class="abstract-button"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
        <div class="serv">
            <i class="fa-solid fa-users"></i>
            <div class="text">
                <h2>Manage your account</h2>
                <p>Configure your account settings, such as your email, profile details, and password</p>
                <a href="#"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
        <div class="serv">
            <i class="fa-solid fa-puzzle-piece"></i>
            <div class="text">
                <h2>Manage organizations, teams, and projects</h2>
                <p>Use Abstract organizations, teams, and projects to organize your people and your work.</p>
                <a href="#"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
        <div class="serv">
            <i class="fa-solid fa-dollar-sign"></i>
            <div class="text">
                <h2>Manage billing</h2>
                <p>Change subscriptions and payment details.</p>
                <a href="#"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
        <div class="serv">
            <i class="fa-solid fa-key"></i>
            <div class="text">
                <h2>Authenticate to Abstract</h2>
                <p>Set up and configure SSO, SCIM, and Just-in-Time provisioning.</p>
                <a href="#"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
        <div class="serv">
            <i class="fa-solid fa-comment-dots"></i>
            <div class="text">
                <h2>Abstract support</h2>
                <p>Get in touch with a human.</p>
                <a href="#"><span class="learn-more">Learn more</span><i
                        class="fa-solid fa-arrow-right learn-more-icon"></i></a>
            </div>
        </div>
    </div>
    <div class="abstract">
        <button class="back-button" id="backButton"><i class="fas fa-arrow-left"></i> Back to Services</button>
        
        <div class="ab">
            <h2>Get started in Abstract</h2>
            <ul>
                <li><a href="">Try out Abstract</a></li>
                <li><a href="">The Abstract Design Workflow</a></li>
                <li><a href="">Create a branch</a></li>
                <li><a href="">Open untracked vs. creating a branch</a></li>
                <li><a href="">Change branch status</a></li>
                <li><a href="">Rename a branch</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Using the Abstract Desktop App</h2>
            <ul>
                <li><a href="">Update to the newest version of Abstract</a></li>
                <li><a href="">Backing Up your Work in Abstract</a></li>
                <li><a href="">System requirements</a></li>
                <li><a href="">Downloading the Abstract Desktop Application</a></li>
                <li><a href="">The Abstract plugin</a></li>
                <li><a href="">Keyboard shortcuts</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Working in Projects</h2>
            <ul>
                <li><a href="">Try out Abstract</a></li>
                <li><a href="">The Abstract Design Workflow</a></li>
                <li><a href="">Start Working In Abstract</a></li>
                <li><a href="">Practice Abstract workflow</a></li>
                <li><a href="">Glossary</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Commit your work</h2>
            <ul>
                <li><a href="">A guide to commits</a></li>
                <li><a href="">The Abstract Design Workflow</a></li>
                <li><a href="">Committing changes in a branch</a></li>
                <li><a href="">Commit history</a></li>
                <li><a href="">Troubleshoot your commits</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Merge your work</h2>
            <ul>
                <li><a href="">A Guide to Merging</a></li>
                <li><a href="">Merging to the main branch</a></li>
                <li><a href="">Resolve conflicts</a></li>
                <li><a href="">Restore to previous commit</a></li>
                <li><a href="">Merge restrictions</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Work with libraries</h2>
            <ul>
                <li><a href="">Libraries Overview</a></li>
                <li><a href="">The Abstract Design Workflow</a></li>
                <li><a href="">Link a library</a></li>
                <li><a href="">Add a Library</a></li>
                <li><a href="">Update a library</a></li>
                <li><a href="">Work with dependencies</a></li>
                <li><a href="">Manage your libraries</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Collaborate in projects</h2>
            <ul>
                <li><a href="">Share your designs</a></li>
                <li><a href="">Request a design review</a></li>
                <li><a href="">Use collections</a></li>
                <li><a href="">Sections within collections</a></li>
                <li><a href="">Leave comments and annotations</a></li>
                <li><a href="">Assets</a></li>
            </ul>
        </div>
        <div class="ab">
            <h2>Troubleshooting Abstract</h2>
            <ul>
                <li><a href="">General Troubleshooting</a></li>
                <li><a href="">Troubleshoot sync errors</a></li>
                <li><a href="">Resolve a pending commit</a></li>
                <li><a href="">Resolve diverged branches</a></li>
                <li><a href="">Previews and asset generation</a></li>
                <li><a href="">Sync library components in Sketch</a></li>
            </ul>
        </div>
        <div class="abp">
            <h2>Abstract Best Practices</h2>
            <div class="parts-container">
                <div class="part">
                    <h4>Main</h4>
                    <ul>
                        <li><a href="">Define the main branch</a></li>
                    </ul>
                </div>
                <div class="part">
                    <h4>Branching</h4>
                    <ul>
                        <li><a href="">Set up a new branch</a></li>
                        <li><a href="">Working in a branch</a></li>
                        <li><a href="">Prepare your branch for merging</a></li>
                    </ul>
                </div>
                <div class="part">
                    <h4>Committing</h4>
                    <ul>
                        <li><a href="">When to commit</a></li>
                        <li><a href="">Committing — Part 2</a></li>
                    </ul>
                </div>
                <div class="part">
                    <h4>Merging</h4>
                    <ul>
                        <li><a href="">Update from the main branch before merging</a></li>
                        <li><a href="">Resolve merge conflicts</a></li>
                        <li><a href="">Clean up your branch before merging</a></li>
                    </ul>
                </div>
                <div class="part">
                    <h4>Design systems</h4>
                    <ul>
                        <li><a href="">design Libraries</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
    <div class="footer">
        <div class="box">
            <h3>ABSTRACT</h3>
            <div class="links">
                <a href="">start trial</a>
                <a href="">pricing</a>
                <a href="">download</a>
            </div>
        </div>
        <div class="box">
            <h3>RESOURSES</h3>
            <div class="links">
                <a href="">blog</a>
                <a href="">help center</a>
                <a href="">place notes</a>
                <a href="">status</a>
            </div>
        </div>
        <div class="box">
            <h3>COMMUNITY</h3>
            <div class="links">
                <a href="">twitter</a>
                <a href="">linkedin</a>
                <a href="">facebook</a>
                <a href="">dribble</a>
                <a href="">podcast</a>
            </div>
        </div>
        <div class="box last">
            <h3>COMPANY</h3>
            <div class="links">
                <a href="">about us</a>
                <a href="">careers</a>
                <a href="">legal</a>
                <h3 class="contact">contact us </h3>
                <a href="" class="email">info@goabstract.com</a>
            </div>
        </div>
        <div class="foot">
            <img src="photos/depositphotos_75770229-stock-illustration-white-letter-s-logo.jpg" alt="">
            <p>© 2025 Abstract, Inc. All rights reserved.</p>
        </div>
    </div>
        <script>let abstractSection = document.querySelector(".abstract");
        let abstractButtons = document.querySelectorAll(".abstract-button");
        let section = document.querySelector(".services");
        let backButton = document.getElementById("backButton");
        
        // إخفاء قسم abstract عند التحميل
        abstractSection.style.display = "none";
        
        // إضافة حدث النقر لكل أزرار abstract-button
        abstractButtons.forEach(button => {
            button.addEventListener("click", function(e) {
                e.preventDefault();
                section.style.display = "none";
                abstractSection.style.display = "grid";
                // التمرير إلى الأعلى لرؤية المحتوى الجديد
                window.scrollTo({top: 0, behavior: 'smooth'});
            });
        });
        
        // إضافة حدث النقر للزر الرجوع
        backButton.addEventListener("click", function() {
            abstractSection.style.display = "none";
            section.style.display = "grid";
            // التمرير إلى الأعلى لرؤية المحتوى الجديد
            window.scrollTo({top: 0, behavior: 'smooth'});
        });</script>
    
</body>

</html>
