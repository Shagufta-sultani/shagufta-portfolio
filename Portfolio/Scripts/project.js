const projectList = [
    {
        id: 1,
        number: "01",
        title: "AI Tool",
        description: "AI-tool involves designing, developing and deploying software .",
        techStack: ["React", "Bootstrap"],
        Image: "img/ai img.jpg",
        liveLink: "https://sm-react-ai-tool-638df.netlify.app",
        githubLink: "https://github.com/Shagufta-sultani",
    },
     {
        id: 2,
        number: "02",
        title: "Food Website",
        description: "Allows users to view restaurant menus and order food for home delivery.",
         techStack: ["HTML", "CSS", "JavaScript"],
        Image: "img/organic food.jpg",
        liveLink: "#",
        githubLink: "https://github.com/Shagufta-sultani",
    }
];
 
const projects = document.querySelector(".projects");

let currentIndex = 0;

const renderProject = (index) =>{
    const projectContent = projectList[index];

    const previousDisabled = currentIndex === 0;

    const nextDisabled = currentIndex === projectList.length - 1;

    projects.innerHTML = `
      <div class="project-info">
                    <h3>${projectContent?.number}</h3>
                    <h4>${projectContent?.title}</h4>
                    <p>${projectContent?.description}</p>
                     <div class="tech-stack">
                       ${projectContent?.techStack?.map((tech, i)=>{
                        return`
                         <span key=${i}>${tech}</span>`;
                       }).join(",")}
                         </div>
                        <hr>
                        <div class="links">
                            <a href="${projectContent?.liveLink}">
                                <i class="ph ph-arrow-right"></i>
                            </a>
                            <a href="${projectContent?.githubLink}">
                                  <i class="ph ph-github-logo"></i>
                            </a>
                        </div>
                   </div>
                    <div class="carousel">
                <img src="${projectContent?.Image}" alt="${projectContent?.title}">

                <div class="arrows">
                    <a href="#" id="previous"
                    class="${previousDisabled?"disabled-btn"
                        :""
                    }">
                        <i class="ph ph-caret-left"></i>
                    </a>
                     <a href="#" id="next"
                    class="${nextDisabled?"disabled-btn"
                        :""
                    }">
                        <i class="ph ph-caret-right"></i>
                    </a>
                </div> 
            </div>
    `;
    document.getElementById('previous').addEventListener("click",(e)=>{
        e.preventDefault();
        if(currentIndex > 0){
            currentIndex--;
             renderProject(currentIndex);
        };   
    });

      document.getElementById('next').addEventListener("click",(e)=>{
        e.preventDefault();
        if(currentIndex <  projectList.length - 1){
            currentIndex++;
             renderProject(currentIndex);
        };    
    });
};

renderProject(currentIndex);


