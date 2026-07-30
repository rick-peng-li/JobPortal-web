import UserType from "../models/user/user-type.model";
import UserAccount from "../models/user/user-account.model";
import JobType from "../models/job/job_type.model";
import JobLocation from "../models/job/job_location.model";
import BusinessStream from "../models/company-profile/business_stream.model";
import Company from "../models/company-profile/company.model";
import JobPost from "../models/job/job_post.model";
import SkillSet from "../models/job-seeker-profile/skill_set.model";
import bcrypt from "bcrypt";

export default class DatabaseSeeder {
  public static async run() {
    console.log("🌱[Seeder]: Starting database seeding...");

    await this.seedUserTypes();
    await this.seedJobTypes();
    await this.seedJobLocations();
    await this.seedBusinessStreams();
    await this.seedCompanies();
    await this.seedUsers();
    await this.seedSkills();
    await this.seedJobPosts();

    console.log("✅[Seeder]: Database seeding completed!");
  }

  private static async seedUserTypes() {
    const data = [
      { user_type_name: "job_seeker", user_type_display_name: "Job Seeker" },
      { user_type_name: "hr_recruiter", user_type_display_name: "HR Recruiter" },
    ];
    for (const item of data) {
      if (!(await UserType.findOne({ user_type_name: item.user_type_name }))) {
        await UserType.create(item);
        console.log(`  Created UserType: ${item.user_type_name}`);
      }
    }
  }

  private static async seedJobTypes() {
    const data = [
      { job_type: "Full-time" },
      { job_type: "Part-time" },
      { job_type: "Contract" },
      { job_type: "Remote" },
      { job_type: "Internship" },
    ];
    for (const item of data) {
      if (!(await JobType.findOne({ job_type: item.job_type }))) {
        await JobType.create(item);
        console.log(`  Created JobType: ${item.job_type}`);
      }
    }
  }

  private static async seedJobLocations() {
    const data = [
      { street_address: "1600 Amphitheatre Parkway", city: "Mountain View", state: "California", country: "USA", zip_code: "94043" },
      { street_address: "1 Hacker Way", city: "Menlo Park", state: "California", country: "USA", zip_code: "94025" },
      { street_address: "410 Terry Ave North", city: "Seattle", state: "Washington", country: "USA", zip_code: "98109" },
      { street_address: "One Microsoft Way", city: "Redmond", state: "Washington", country: "USA", zip_code: "98052" },
      { street_address: "500 Apple Park Way", city: "Cupertino", state: "California", country: "USA", zip_code: "95014" },
      { street_address: "123 Tech Boulevard", city: "San Francisco", state: "California", country: "USA", zip_code: "94105" },
      { street_address: "Remote", city: "Remote", state: "Remote", country: "Remote", zip_code: "00000" },
      { street_address: "221B Baker Street", city: "London", state: "England", country: "UK", zip_code: "NW1 6XE" },
      { street_address: "1-7-1 Sotokanda", city: "Chiyoda", state: "Tokyo", country: "Japan", zip_code: "101-0021" },
    ];
    for (const item of data) {
      if (!(await JobLocation.findOne({ city: item.city, country: item.country }))) {
        await JobLocation.create(item);
        console.log(`  Created JobLocation: ${item.city}, ${item.country}`);
      }
    }
  }

  private static async seedBusinessStreams() {
    const data = [
      { business_stream_name: "Technology" },
      { business_stream_name: "Finance" },
      { business_stream_name: "Healthcare" },
      { business_stream_name: "Education" },
      { business_stream_name: "E-commerce" },
      { business_stream_name: "Consulting" },
    ];
    for (const item of data) {
      if (!(await BusinessStream.findOne({ business_stream_name: item.business_stream_name }))) {
        await BusinessStream.create(item);
        console.log(`  Created BusinessStream: ${item.business_stream_name}`);
      }
    }
  }

  private static async seedCompanies() {
    const technologyStream = await BusinessStream.findOne({ business_stream_name: "Technology" });
    const financeStream = await BusinessStream.findOne({ business_stream_name: "Finance" });
    const healthcareStream = await BusinessStream.findOne({ business_stream_name: "Healthcare" });
    const ecommerceStream = await BusinessStream.findOne({ business_stream_name: "E-commerce" });

    const data = [
      {
        company_name: "Google",
        profile_description: "Google is a global technology leader focused on improving the ways people connect with information.",
        business_stream_id: technologyStream?._id,
        establishment_date: new Date("1998-09-04"),
        company_website_url: "https://www.google.com",
      },
      {
        company_name: "Facebook",
        profile_description: "Facebook is a social networking service company that enables people to connect and share.",
        business_stream_id: technologyStream?._id,
        establishment_date: new Date("2004-02-04"),
        company_website_url: "https://www.facebook.com",
      },
      {
        company_name: "Amazon",
        profile_description: "Amazon is the world's largest e-commerce marketplace and cloud computing platform.",
        business_stream_id: ecommerceStream?._id,
        establishment_date: new Date("1994-07-05"),
        company_website_url: "https://www.amazon.com",
      },
      {
        company_name: "Microsoft",
        profile_description: "Microsoft is a technology company that develops software, services, devices and solutions.",
        business_stream_id: technologyStream?._id,
        establishment_date: new Date("1975-04-04"),
        company_website_url: "https://www.microsoft.com",
      },
      {
        company_name: "Apple",
        profile_description: "Apple designs, manufactures and markets smartphones, personal computers, and accessories.",
        business_stream_id: technologyStream?._id,
        establishment_date: new Date("1976-04-01"),
        company_website_url: "https://www.apple.com",
      },
      {
        company_name: "JPMorgan Chase",
        profile_description: "JPMorgan Chase is a leading global financial services firm.",
        business_stream_id: financeStream?._id,
        establishment_date: new Date("1799-12-31"),
        company_website_url: "https://www.jpmorganchase.com",
      },
      {
        company_name: "Pfizer",
        profile_description: "Pfizer is one of the world's leading biopharmaceutical companies.",
        business_stream_id: healthcareStream?._id,
        establishment_date: new Date("1849-01-01"),
        company_website_url: "https://www.pfizer.com",
      },
    ];
    for (const item of data) {
      if (!(await Company.findOne({ company_name: item.company_name }))) {
        await Company.create(item);
        console.log(`  Created Company: ${item.company_name}`);
      }
    }
  }

  private static async seedUsers() {
    const jobSeekerType = await UserType.findOne({ user_type_name: "job_seeker" });
    const hrRecruiterType = await UserType.findOne({ user_type_name: "hr_recruiter" });

    const users = [
      {
        email: "seeker1@example.com",
        password: "password123",
        user_type_id: jobSeekerType?._id,
        date_of_birth: new Date("1995-05-15"),
        gender: "Male",
        is_active: true,
        contact_number: "+1-555-0101",
        email_notification_active: true,
        sms_notification_active: false,
        user_image: "",
      },
      {
        email: "seeker2@example.com",
        password: "password123",
        user_type_id: jobSeekerType?._id,
        date_of_birth: new Date("1990-08-20"),
        gender: "Female",
        is_active: true,
        contact_number: "+1-555-0102",
        email_notification_active: true,
        sms_notification_active: true,
        user_image: "",
      },
      {
        email: "recruiter@google.com",
        password: "password123",
        user_type_id: hrRecruiterType?._id,
        date_of_birth: new Date("1985-03-10"),
        gender: "Female",
        is_active: true,
        contact_number: "+1-555-0201",
        email_notification_active: true,
        sms_notification_active: false,
        user_image: "",
      },
      {
        email: "recruiter@facebook.com",
        password: "password123",
        user_type_id: hrRecruiterType?._id,
        date_of_birth: new Date("1988-11-22"),
        gender: "Male",
        is_active: true,
        contact_number: "+1-555-0202",
        email_notification_active: true,
        sms_notification_active: false,
        user_image: "",
      },
    ];

    for (const userData of users) {
      if (!(await UserAccount.findOne({ email: userData.email }))) {
        await UserAccount.create({
          ...userData,
          registration_date: new Date(),
        });
        console.log(`  Created User: ${userData.email}`);
      }
    }
  }

  private static async seedSkills() {
    const data = [
      { skill_set_name: "JavaScript" },
      { skill_set_name: "TypeScript" },
      { skill_set_name: "React" },
      { skill_set_name: "Node.js" },
      { skill_set_name: "Python" },
      { skill_set_name: "Java" },
      { skill_set_name: "UI/UX Design" },
      { skill_set_name: "Product Management" },
      { skill_set_name: "Data Analysis" },
      { skill_set_name: "Machine Learning" },
      { skill_set_name: "SQL" },
      { skill_set_name: "MongoDB" },
      { skill_set_name: "AWS" },
      { skill_set_name: "Docker" },
      { skill_set_name: "Kubernetes" },
    ];
    for (const item of data) {
      if (!(await SkillSet.findOne({ skill_set_name: item.skill_set_name }))) {
        await SkillSet.create(item);
        console.log(`  Created Skill: ${item.skill_set_name}`);
      }
    }
  }

  private static async seedJobPosts() {
    const jobTypes = await JobType.find();
    const locations = await JobLocation.find();
    const companies = await Company.find();
    const users = await UserAccount.find();

    const google = companies.find(c => c.company_name === "Google");
    const facebook = companies.find(c => c.company_name === "Facebook");
    const amazon = companies.find(c => c.company_name === "Amazon");
    const microsoft = companies.find(c => c.company_name === "Microsoft");
    const apple = companies.find(c => c.company_name === "Apple");

    const fullTime = jobTypes.find(t => t.job_type === "Full-time");
    const partTime = jobTypes.find(t => t.job_type === "Part-time");
    const contract = jobTypes.find(t => t.job_type === "Contract");
    const remote = jobTypes.find(t => t.job_type === "Remote");

    const mtView = locations.find(l => l.city === "Mountain View");
    const menloPark = locations.find(l => l.city === "Menlo Park");
    const seattle = locations.find(l => l.city === "Seattle");
    const redmond = locations.find(l => l.city === "Redmond");
    const cupertino = locations.find(l => l.city === "Cupertino");
    const sf = locations.find(l => l.city === "San Francisco");
    const remoteLoc = locations.find(l => l.city === "Remote");

    const recruiterGoogle = users.find(u => u.email === "recruiter@google.com");
    const recruiterFacebook = users.find(u => u.email === "recruiter@facebook.com");

    const jobPosts = [
      {
        title: "Senior Frontend Engineer",
        company: google,
        jobType: fullTime,
        location: mtView,
        description: "Join Google's search team to build the next generation of search interfaces. You'll work with cutting-edge technologies and collaborate with world-class engineers. Must have 5+ years of experience in frontend development with expertise in React, TypeScript, and modern web technologies.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Full Stack Developer",
        company: facebook,
        jobType: fullTime,
        location: menloPark,
        description: "Facebook is looking for talented full-stack developers to help build and maintain our social platform. You'll work across the stack using React, Node.js, and various backend technologies. Strong problem-solving skills and a passion for building scalable applications are required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Cloud Solutions Architect",
        company: amazon,
        jobType: contract,
        location: seattle,
        description: "Design and implement cloud-native solutions on AWS platform. Work with microservices, serverless architectures, and distributed systems. You'll help customers achieve their digital transformation goals through innovative cloud solutions.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Data Scientist",
        company: microsoft,
        jobType: fullTime,
        location: redmond,
        description: "Apply advanced analytics and machine learning techniques to solve business problems. Work with large datasets, build predictive models, and deliver insights to stakeholders. Strong background in statistics, Python, and data visualization required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "iOS Developer",
        company: apple,
        jobType: fullTime,
        location: cupertino,
        description: "Build amazing iOS applications that delight users. Work with Swift, SwiftUI, and the latest Apple technologies. Contribute to the development of world-class mobile experiences on iPhone, iPad, and Apple Watch.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "UX/UI Designer",
        company: google,
        jobType: fullTime,
        location: remoteLoc,
        description: "Design intuitive and beautiful user experiences for Google's products. Conduct user research, create wireframes and prototypes, and collaborate with engineers to implement pixel-perfect designs. Portfolio required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "DevOps Engineer",
        company: microsoft,
        jobType: remote,
        location: remoteLoc,
        description: "Manage and optimize cloud infrastructure on Azure. Implement CI/CD pipelines, automate deployment processes, and ensure system reliability and scalability. Experience with Docker, Kubernetes, and Terraform is essential.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Product Manager",
        company: amazon,
        jobType: fullTime,
        location: seattle,
        description: "Lead product development initiatives for Amazon's e-commerce platform. Define product vision, prioritize features, and work closely with engineering teams. Strong analytical skills and customer obsession required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Security Engineer",
        company: facebook,
        jobType: fullTime,
        location: sf,
        description: "Protect Facebook's platform and user data. Conduct security audits, develop security protocols, and respond to security incidents. Knowledge of penetration testing, cryptography, and security frameworks required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Machine Learning Engineer",
        company: google,
        jobType: fullTime,
        location: mtView,
        description: "Develop and deploy machine learning models for Google's products. Work with large-scale neural networks, NLP, and computer vision. Strong background in TensorFlow, PyTorch, and ML engineering required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "QA Engineer",
        company: apple,
        jobType: partTime,
        location: cupertino,
        description: "Ensure Apple's products meet the highest quality standards. Develop test plans, execute automated tests, and report bugs. Experience with testing frameworks and methodologies required.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
      {
        title: "Backend Engineer",
        company: microsoft,
        jobType: fullTime,
        location: redmond,
        description: "Build scalable backend services that power Microsoft's products. Work with C#, .NET, and cloud technologies. Design and implement APIs that serve millions of users worldwide.",
        isCompanyNameHidden: false,
        posted_by: recruiterFacebook,
      },
    ];

    for (const jobData of jobPosts) {
      if (!(await JobPost.findOne({
        posted_by: jobData.posted_by,
        job_description: jobData.description.substring(0, 100),
      }))) {
        await JobPost.create({
          posted_by: jobData.posted_by?._id,
          job_type_id: jobData.jobType?._id,
          company_id: jobData.company?._id,
          job_location_id: jobData.location?._id,
          is_company_name_hidden: jobData.isCompanyNameHidden,
          job_description: jobData.description,
          created_date: new Date(),
          is_active: true,
        });
        console.log(`  Created JobPost: ${jobData.title}`);
      }
    }
  }
}
