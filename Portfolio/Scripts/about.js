const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

document.addEventListener("DOMContentLoaded", () =>{
    if(aboutTabs) {
        aboutTabs[0].click();
    }
});

aboutTabs.forEach((tab) => {
    tab.addEventListener("click", (e)=>{
        e.preventDefault();

        aboutTabs.forEach((a)=>{
            a.classList.remove("active");
        });

        tab.classList.add("active");

        aboutContent.forEach((c) =>{
            c.classList.remove("active");
        });

        const activeTab = tab.dataset.section;
        document.getElementById(activeTab).classList.add("active");

        if(activeTab === "experience"){
            const experiences = document.querySelector(".experience-list");

            const experienceList = [{

                id: 1,
                date: " March 2025 - Aug 2025",
                position: "Front-end Developer",
                company:"WebTech",
                details: " Developed custom websites for local businesses using HTML, CSS, JavaScript and wordPress."
                
            },{
                      id: 2,
                date: " 2023 - 2024",
                position: "Front-end Developer",
                company: "Software Technology park",
                details: "Built responsive and  optimized UIs using React.js and Tailwind CSS."  
            }];

            const experienceContent = experienceList.map((ele) =>{
                return `<div class="experience-box" key=${ele?.id}>
                        <h4> ${ele?.date}</h4>
                        <h3>${ele?.position}</h3>
                        <div class="company-name">
                            <span></span>
                            <p>${ele?.company}</p>
                        </div>
                        <p>${ele?.details}</p>
                    </div>`;
            }).join("");

            if(experiences){
                experiences.innerHTML = experienceContent;
            }
        } else if(activeTab === "education"){
            const education = document.querySelector(".education-list");
            const educationList = [{
                id :1,
                date: "2023 - 2027",
                degree: "Bachelor of Computer Science(BCC)",
                Institution: "Baltistan University Skardu",
                details: " Studied core subjects like Data Structures, Web Development, and Operating Systems. Build multiple academic projects using JavaScript and the MERN stack."
            }, {
                      id :2,
                date: "2021 - 2023",
                degree: "Higher Secondary Education (HSC Science)",
                Institution: "Women Degree College Skardu",
                details: "Focused on Physics, Computer and Mathematics. Developed a strong foundation in logical thinking and Problem-solving."
            },
        {
                  id :3,
                date: "2019 - 2021",
                degree: "Secondary School Certificate (SSC)",
                Institution: "Kamsac School and College Skardu",
                details: "Completed Basic Schooling with distinction. Actively participated in computer clubs and tech-related events."
        }];

        const educationContent = educationList.map((ele) =>{
            return `
            <div class="experience-box" key=${ele?.id}>
                            <h4>${ele?.date}</h4>
                            <h3>${ele?.degree}</h3>
                            <div class="company-name">
                                <span></span>
                                <p>${ele?.Institution}</p>
                            </div>
                            <p>${ele?.details}</p>
                        </div>`
        }).join("");
        if(education) {
            education.innerHTML = educationContent;
        }
        } else if(activeTab === "skills"){
            const skills = document.querySelector(".skill-list");

            const skillList = [
                {
                    id : 1,
                    name : "HTML - Hyper Text Markup Language",
                    Icon: "img/html.png"
                },
                  {
                    id : 2,
                    name : "CSS - Cascading Style Sheet",
                    Icon: "img/css.png"
                },
                  {
                    id : 3,
                    name : "JavaScript",
                    Icon: "img/js.png"
                },
                  {
                    id : 4,
                    name : "Bootstrap",
                    Icon: "img/bootstrap.png"
                },
                  {
                    id : 5,
                    name : "React JS",
                    Icon: "img/react.png"
                },
            ];
            const skillContent = skillList.map((ele)=>{
                return `
                 <div class="skill-box" key=${ele?.id}>
                        <img src="${ele?.Icon}" alt="${ele?.name}"
                        title="${ele?.name}"
                        loading="lazy">
                    </div>`;
            }).join("");

            if(skills){
                skills.innerHTML = skillContent;
            }
        }else if(activeTab === "about-me"){
            const myInfo = document.querySelector(".my-info");

            const infoList = [
                {
                    id: 1,
                    key: "Name :",
                    value: " Shagufta Sultani"
                },
                 {
                    id: 2,
                    key: "Country :",
                    value: "Pakistan"
                },
                 {
                    id: 3,
                    key: "Industry :",
                    value: "Software & IT"
                },
                 {
                    id: 4,
                    key: "Experience :",
                    value: "2+ years"
                },
                 {
                    id: 5,
                    key: "Address :",
                    value: "Skardu"
                },
            ];
            const infoContent = infoList.map((ele)=>{
                return `
                <div class="info-box" key=${ele?.id}>
                <span>${ele?.key}</span>
                <span>${ele?.value}</span>

                </div>`;
            }).join("");
            if(myInfo) {
                myInfo.innerHTML = infoContent;
            }
        }
});
});