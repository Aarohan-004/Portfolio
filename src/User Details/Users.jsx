import "./Users.css";
import PersonalDetails from "./PersonalDetails";
import UserForm from "./UserForm";
import { useState } from "react";

const Users = () => {
  const [showForm, setShowForm] = useState(false);

  const users = [
    {
      id: 1,
      firstName: "Aarohan",
      lastName: "Shakya",
      profilePicture: "aarohan.jpg",
      age: 32,
      education: "Bachelor's",
      occupation: "Software Developer",
      address: {
        street: "Jyatha",
        city: "Kathmandu",
        state: "Bagmati",
        country: "Nepal",
      },
      fathersName: "Amir Ratna Shakya",
      mothersName: "Ramita Shakya",
      grandFathersName: "Ratna Raj Shakya",
      grandMothersName: "Pancha Kumari Shakya",
      martialStatus: "Unmarried",
      company: "Aster Innovations Inc",
      experience: 2,
      skills: [
        "Digital Marketing",
        "SEO",
        "Data Analytics",
        "Content Strategy",
      ],
      hobbies: ["Sports", "Yoga", "Listening Music"],
      isActive: true,
    },
    {
      id: 2,
      firstName: "Michael",
      lastName: "Rodriguez",
      profilePicture: "https://randomuser.me/api/portraits/men/2.jpg",
      age: 35,
      education: "Doctor of Medicine",
      occupation: "Cardiologist",
      address: {
        street: "789 Medical Blvd",
        city: "Boston",
        state: "MA",
        country: "USA",
      },
      fathersName: "Carlos Rodriguez",
      mothersName: "Maria Rodriguez",
      grandFathersName: "Juan Rodriguez",
      grandMothersName: "Isabella Rodriguez",
      martialStatus: "Married",
      company: "Boston General Hospital",
      experience: 7,
      skills: [
        "Cardiology",
        "Patient Care",
        "Medical Research",
        "Emergency Medicine",
      ],
      hobbies: ["Running", "Classical Music", "Chess"],
      isActive: true,
    },
    {
      id: 3,
      firstName: "Emily",
      lastName: "Johnson",
      profilePicture: "https://randomuser.me/api/portraits/women/3.jpg",
      age: 29,
      education: "Master's in Education",
      occupation: "High School Teacher",
      address: {
        street: "321 Oak Street",
        city: "Seattle",
        state: "WA",
        country: "USA",
      },
      fathersName: "Thomas Johnson",
      mothersName: "Patricia Johnson",
      grandFathersName: "Edward Johnson",
      grandMothersName: "Margaret Johnson",
      martialStatus: "Single",
      company: "Seattle Public Schools",
      experience: 6,
      skills: [
        "Curriculum Development",
        "Classroom Management",
        "Educational Technology",
      ],
      hobbies: ["Painting", "Hiking", "Book Club"],
      isActive: true,
    },
    {
      id: 4,
      firstName: "Luca",
      lastName: "Moretti",
      profilePicture: "https://randomuser.me/api/portraits/men/4.jpg",
      age: 41,
      education: "Culinary Arts Degree",
      occupation: "Executive Chef",
      address: {
        street: "555 Gourmet Lane",
        city: "Chicago",
        state: "IL",
        country: "USA",
      },
      fathersName: "Giovanni Moretti",
      mothersName: "Elena Moretti",
      grandFathersName: "Antonio Moretti",
      grandMothersName: "Francesca Moretti",
      martialStatus: "Divorced",
      company: "La Bella Vita Restaurant",
      experience: 18,
      skills: [
        "Italian Cuisine",
        "Menu Planning",
        "Kitchen Management",
        "Wine Pairing",
      ],
      hobbies: ["Gardening", "Fishing", "Wine Collecting"],
      isActive: true,
    },
    {
      id: 5,
      firstName: "Aisha",
      lastName: "Khan",
      profilePicture: "https://randomuser.me/api/portraits/women/5.jpg",
      age: 37,
      education: "Master of Architecture",
      occupation: "Lead Architect",
      address: {
        street: "888 Design Way",
        city: "Austin",
        state: "TX",
        country: "USA",
      },
      fathersName: "Omar Khan",
      mothersName: "Fatima Khan",
      grandFathersName: "Ahmed Khan",
      grandMothersName: "Zara Khan",
      martialStatus: "Married",
      company: "Urban Design Collective",
      experience: 12,
      skills: [
        "Sustainable Design",
        "3D Modeling",
        "Project Management",
        "AutoCAD",
      ],
      hobbies: ["Pottery", "Mountain Biking", "Architecture Photography"],
      isActive: true,
    },
    {
      id: 6,
      firstName: "Alex",
      lastName: "Williams",
      profilePicture: "https://randomuser.me/api/portraits/men/6.jpg",
      age: 23,
      education: "Bachelor's in Business Administration",
      occupation: "Business Analyst",
      address: {
        street: "234 Startup Blvd",
        city: "Denver",
        state: "CO",
        country: "USA",
      },
      fathersName: "James Williams",
      mothersName: "Susan Williams",
      grandFathersName: "Charles Williams",
      grandMothersName: "Elizabeth Williams",
      martialStatus: "Single",
      company: "Innovate Corp",
      experience: 1,
      skills: ["Data Analysis", "Excel", "PowerPoint", "Market Research"],
      hobbies: ["Rock Climbing", "Podcasting", "Language Learning"],
      isActive: true,
    },

    {
      id: 7,
      firstName: "David",
      lastName: "Kim",
      profilePicture: "https://randomuser.me/api/portraits/men/7.jpg",
      age: 27,
      education: "Bachelor's in Software Engineering",
      occupation: "Senior Software Engineer",
      address: {
        street: "101 Tech Drive",
        city: "San Jose",
        state: "CA",
        country: "USA",
      },
      fathersName: "Jin Kim",
      mothersName: "Soo Kim",
      grandFathersName: "Hoon Kim",
      grandMothersName: "Mi Kim",
      martialStatus: "Engaged",
      company: "Google",
      experience: 5,
      skills: ["Python", "Go", "Kubernetes", "Cloud Architecture"],
      hobbies: ["Board Games", "Home Automation", "Cooking"],
    },
    {
      id: 8,
      firstName: "Isabella",
      lastName: "Martinez",
      profilePicture: "https://randomuser.me/api/portraits/women/8.jpg",
      age: 34,
      education: "BFA in Fine Arts",
      occupation: "Visual Artist",
      address: {
        street: "22 Art Studio Lane",
        city: "Brooklyn",
        state: "NY",
        country: "USA",
      },
      fathersName: "Miguel Martinez",
      mothersName: "Rosa Martinez",
      grandFathersName: "Carlos Martinez",
      grandMothersName: "Carmen Martinez",
      martialStatus: "Single",
      company: "Self-Employed",
      experience: 10,
      skills: ["Oil Painting", "Digital Art", "Sculpture", "Art Instruction"],
      hobbies: ["Visiting Museums", "Gardening", "Playing Piano"],
      isActive: true,
    },
    {
      id: 9,
      firstName: "Robert",
      lastName: "Thompson",
      profilePicture: "https://randomuser.me/api/portraits/men/9.jpg",
      age: 42,
      education: "Commercial Pilot License",
      occupation: "Airline Captain",
      address: {
        street: "747 Skyway Ave",
        city: "Dallas",
        state: "TX",
        country: "USA",
      },
      fathersName: "William Thompson",
      mothersName: "Barbara Thompson",
      grandFathersName: "George Thompson",
      grandMothersName: "Helen Thompson",
      martialStatus: "Married",
      company: "American Airlines",
      experience: 18,
      skills: ["Flight Operations", "Safety Management", "Navigation Systems"],
      hobbies: ["Flight Simulation", "Travel", "Golf", "Photography"],
      isActive: true,
    },
    {
      id: 10,
      firstName: "Dr. Anjali",
      lastName: "Patel",
      profilePicture: "https://randomuser.me/api/portraits/women/10.jpg",
      age: 38,
      education: "PhD in Biochemistry",
      occupation: "Research Scientist",
      address: {
        street: "333 Research Park",
        city: "Cambridge",
        state: "MA",
        country: "USA",
      },
      fathersName: "Rahul Patel",
      mothersName: "Priya Patel",
      grandFathersName: "Vikram Patel",
      grandMothersName: "Meera Patel",
      martialStatus: "Married",
      company: "MIT Research Lab",
      experience: 12,
      skills: [
        "Molecular Biology",
        "Data Analysis",
        "Scientific Writing",
        "Grant Writing",
      ],
      hobbies: ["Yoga", "Reading Science Fiction", "Hiking"],
      isActive: true,
    },
  ];

  const [usersList, setUsersList] = useState(users);

 const addUserHandler = (newUser) => {
    const userToAdd = {
      ...newUser,
      id: Date.now(),
      isActive: true, // Default to active when adding new user
      address: {
        ...newUser.address,
        street: newUser.address.street || ""
      }
    };
    
    setUsersList((prev) => [...prev, userToAdd]);
    setShowForm(false);
  };

  // Function to toggle active status
  const toggleActiveStatus = (userId) => {
    setUsersList(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? { ...user, isActive: !user.isActive } 
          : user
      )
    );
  };

   return (
    <div className="container">
      <div className="row m-3 g-4 justify-content-center">
        <h1 className="text-center mt-5 text-danger">Users Details</h1>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="active-stats">
            <span className="badge bg-success me-2">
              Active: {usersList.filter(user => user.isActive).length}
            </span>
            <span className="badge bg-secondary">
              Inactive: {usersList.filter(user => !user.isActive).length}
            </span>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Add User
          </button>
        </div>
        
        {showForm && (
          <>
            <div className="modal fade show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-lg">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Add User</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowForm(false)}
                    ></button>
                  </div>
                  
                  <div className="modal-body">
                    <UserForm 
                      onAddUser={addUserHandler} 
                      onClose={() => setShowForm(false)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {usersList.map((userdetails) => (
          <PersonalDetails 
            userdetails={userdetails} 
            key={userdetails.id}
            onToggleActive={() => toggleActiveStatus(userdetails.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Users;