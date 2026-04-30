const members = [
  {
    memberId: "MEM001",
    fullName: "Arnav Sharma",
    role: "Core Member",
    domain: "App Dev",
    community: "Campus Innovation Club",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    status: "active",
    isVerified: true,
    joinDate: "2025-08-12",
    bio: "Helps manage community workshops, demos, and onboarding sessions."
  },
  {
    memberId: "MEM002",
    fullName: "Arpita Verma",
    role: "Design Lead",
    domain: "Web Dev",
    community: "Campus Innovation Club",
    email: "ishita.verma@example.com",
    phone: "+91 91234 56780",
    status: "active",
    isVerified: true,
    joinDate: "2025-09-03",
    bio: "Creates event branding, social graphics, and poster systems for club activities."
  },
  {
    memberId: "MEM003",
    fullName: "Rohan Das",
    role: "Volunteer",
    domain: "Operations",
    community: "Campus Innovation Club",
    email: "rohan.das@example.com",
    phone: "+91 99887 76655",
    status: "inactive",
    isVerified: false,
    joinDate: "2024-11-25",
    bio: "Previously supported logistics and member coordination during events."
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
