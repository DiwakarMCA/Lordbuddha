import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bca',
  imports: [CommonModule],
  templateUrl: './bca.component.html',
  styleUrl: './bca.component.css'
})
export class BcaComponent {
 courseData = [
    {
      label: 'Overview',
      value: `The Bachelor of Computer Applications (BCA) is a 3-year undergraduate program that builds a strong foundation in computer science and IT. It is designed to prepare students for careers in software development, data analytics, IT services, and higher studies like MCA and MBA.`
    },
    {
      label: 'Duration',
      value: '3 Years (6 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        '10+2 from any recognized board',
        'Minimum 45% marks (General Category)',
        'Minimum 40% marks (Reserved Categories)',
        'ITI / Polytechnic also eligible (as per RTU norms)'
      ]
    },
    {
      label: 'Specializations',
      list: [
        'Software Development',
        'Web Development',
        'Data Science & Analytics',
        'Cyber Security',
        'Cloud Computing',
        'Mobile Application Development'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core Subjects (Programming, DBMS, OS, Networks)',
        'Practical / Laboratory Work',
        'Elective Subjects (AI, Data Science, Cloud)',
        'Industrial Training (5th Semester)',
        'Final Year Project / Dissertation'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Programming (C, Java, Python)',
        'Problem-solving & logical thinking',
        'Database management & data analysis',
        'Web and application development',
        'Communication and professional skills'
      ]
    },
    {
      label: 'Career Opportunities (Private Sector)',
      list: [
        'Software Developer',
        'Web Designer & Developer',
        'Mobile App Developer',
        'Cybersecurity Analyst',
        'Data Analyst',
        'System Administrator',
        'IT Support Specialist',
        'Digital Marketer'
      ]
    },
    {
      label: 'Career Opportunities (Government Sector)',
      list: [
        'Computer Instructor',
        'Information Assistant',
        'Data Entry Operator',
        'Junior Programmer / IT Assistant',
        'E-Governance / IT Support Roles'
      ]
    },
    {
      label: 'Higher Studies Options',
      list: [
        'MCA (Master of Computer Applications)',
        'MBA (Master of Business Administration)',
        'M.Sc. (IT / Computer Science)',
        'Professional Courses (AI, Data Science, Cloud Computing)',
        'Competitive Exams (UPSC, State PSC)'
      ]
    },
    {
      label: 'Why Choose BCA?',
      list: [
        'Strong foundation in computer science',
        'Hands-on learning with projects & internships',
        'High demand for IT professionals',
        'Wide career opportunities',
        'Pathway to MCA, MBA, and advanced IT courses'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admission is conducted through centralized counselling (RTUBBAP-2026) by RTU and is merit-based (12th marks).'
    }
  ];
}
