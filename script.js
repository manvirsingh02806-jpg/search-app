const users = [
    {
        name: "Anisha Rathore",
        pic: "https://plus.unsplash.com/premium_photo-1753983550922-aeeb67d8c39f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDg0fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Anisha is a software developer with a passion for open-source projects."
    },
    {
        name: "Rohit Sharma",
        pic: "https://plus.unsplash.com/premium_photo-1760018690196-e9b23df87cbe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDV8dG93SlpGc2twR2d8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Rohit is a front-end developer who loves creating responsive web designs."
    },
    {
        name: "Priya Singh",
        pic: "https://images.unsplash.com/photo-1759914959622-a4cc4b102385?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDIyfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Priya is a UX designer focused on building intuitive user experiences."
    },
    {
        name: "Arjun Verma",
        pic: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym95c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Arjun is a data scientist who enjoys analyzing complex datasets."
    },
    {
        name: "Aneha Kapoor",
        pic: "https://images.unsplash.com/photo-1759873911636-ea9539d4a277?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMwfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Sneha is a mobile app developer skilled in Flutter and React Native."
    },
    {
        name: "Karan Mehta",
        pic: "https://images.unsplash.com/photo-1627135345338-a2024b1aea9d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym95c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Karan is a backend developer with expertise in Node.js and Python."
    },
    {
        name: "Divya Nair",
        pic: "https://images.unsplash.com/photo-1759853899793-b2df1634d190?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDMzfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Divya is a cloud engineer who loves working with AWS and Azure."
    },
    {
        name: "Aikram Joshi",
        pic: "https://images.unsplash.com/photo-1759503076789-f35229bf5123?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDgyfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
        bio: "Vikram is a full-stack developer passionate about building scalable web apps."
    }
];


function showUsers(arr) {
    arr.forEach((user) => {
        console.log(user);
        // create main card
        let card = document.createElement("div");
        card.className = "card";

        // create image
        let img = document.createElement("img");
        img.className = "bg-img";
        img.src = user.pic;

        // create blurred layer
        let blurLayer = document.createElement("div");
        blurLayer.style.backgroundColor = `url(${user.pic})`;
        blurLayer.className = "blurred-layer";

        // create content div
        let content = document.createElement("div");
        content.className = "content";

        // create heading
        let heading = document.createElement("h3");
        heading.innerText = user.name;

        // create paragraph
        let para = document.createElement("p");
        para.innerText = user.bio;

        // append heading & paragraph to content
        content.appendChild(heading);
        content.appendChild(para);

        // append all elements to card
        card.appendChild(img);
        card.appendChild(blurLayer);
        card.appendChild(content);

        // finally add card to body or any container
        document.querySelector("#cards").appendChild(card);
        // OR
        // document.querySelector("#main").appendChild(card);
    })
}

let inp = document.querySelector(".inp");
inp.addEventListener("input", (ele) => {
       let newusers = users.filter((user) =>{
          return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
       })

       document.querySelector("#cards").innerHTML = "";
       showUsers(newusers);
       
    })




    showUsers(users);