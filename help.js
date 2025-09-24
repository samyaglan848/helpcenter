let abstractSection = document.querySelector(".abstract");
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
        });