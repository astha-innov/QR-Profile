const members = [
  {
    memberId: "MEM001",
    fullName: "Astha Kashyap",
    role: "Member",
    domain: "App Dev",
    email: "25155183@kiit.ac.in",
    status: "active",
    isVerified: true,
    github: "https://github.com/astha-innov",
    linkedin: "https://www.linkedin.com/in/astha-kashyap-ab8b51272/",
    instagram: "https://instagram.com/your-instagram-handle"
  },
  {
    memberId: "MEM002",
    fullName: "Abhisekh Dhal",
    role: "Founder",
    domain: "App Dev",
    email: "abhishekdhalofficial@gmail.com",
    status: "active",
    isVerified: true,
    github: "https://github.com/Abhishekdhal",
    linkedin: "https://www.linkedin.com/in/abhishek--dhal/",
    instagram: "https://instagram.com/your-instagram-handle"
  },
  {
    memberId: "MEM003",
    fullName: "Ananya Raj",
    role: "Flutter Lead",
    domain: "App Dev",
    email: "rajananya1612@gmail.com",
    status: "active",
    isVerified: true,
    github: "https://github.com/ananyaraj12",
    linkedin: "https://www.linkedin.com/in/ananya-raj-8545a736a/",
    instagram: "https://instagram.com/your-instagram-handle"
  }
];

function getAllMembers() {
  return members;
}

function getMemberById(memberId) {
  return members.find((member) => member.memberId === memberId);
}

module.exports = {
  getAllMembers,
  getMemberById
};
