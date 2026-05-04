import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ba',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ba.component.html',
  styleUrls: ['./ba.component.css']
})
export class BaComponent {

  courseData = [
    {
      label: 'Overview',
      value: `The Bachelor of Arts (B.A.) is a versatile undergraduate program designed to provide students with a strong foundation in humanities, social sciences, and liberal arts. It encourages critical thinking, communication skills, creativity, and understanding of society and culture.`
    },
    {
      label: 'Duration',
      value: '3 Years (6 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        'Completion of 10+2 (Higher Secondary) from a recognized board',
        'Open to students from Arts, Commerce, and Science streams'
      ]
    },
    {
      label: 'Specializations / Subjects',
      list: [
        'English Literature',
        'Hindi Literature',
        'Sociology',
        'Political Science',
        'History',
        'Geography',
        'Public Administration',
        'Drawing'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core Subjects (Major discipline)',
        'Elective Subjects (Minor or complementary areas)',
        'Skill Enhancement Courses',
        'Ability Enhancement Courses (communication, environmental studies)'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Critical and analytical thinking',
        'Communication and writing skills',
        'Research and problem-solving abilities',
        'Cultural awareness and social understanding',
        'Leadership and interpersonal skills'
      ]
    },
    {
      label: 'Career Opportunities',
      list: [
        'Teaching and Education',
        'Civil Services and Government Jobs',
        'Journalism and Mass Communication',
        'Content Writing and Publishing',
        'Social Work and NGOs',
        'Human Resources and Administration',
        'Marketing and Public Relations'
      ]
    },
    {
      label: 'Higher Studies Options',
      list: [
        'Master of Arts (M.A.)',
        'MBA (Master of Business Administration)',
        'Law (LLB)',
        'Journalism and Mass Communication',
        'Competitive Exams (IAS, RAS, etc.)'
      ]
    },
    {
      label: 'Why Choose B.A.?',
      list: [
        'Wide range of subject choices',
        'Flexible career opportunities',
        'Strong foundation for higher education',
        'Focus on personal and intellectual growth'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admissions are based on University of Kota guidelines.'
    }
  ];
}