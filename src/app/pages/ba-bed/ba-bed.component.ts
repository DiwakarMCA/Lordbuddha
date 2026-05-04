import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ba-bed',
  imports: [CommonModule],
  templateUrl: './ba-bed.component.html',
  styleUrl: './ba-bed.component.css'
})
export class BaBedComponent {

courseData = [
    {
      label: 'Overview',
      value: `The B.A. B.Ed. is a 4-year integrated undergraduate program that combines arts education with professional teacher training. It is designed for students who aspire to build a career in teaching at secondary and higher secondary levels.`
    },
    {
      label: 'Duration',
      value: '4 Years (8 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        'Completion of 10+2 from a recognized board',
        'Open to students from Arts, Commerce, or Science streams'
      ]
    },
    {
      label: 'Subjects & Specializations',
      list: [
        'English / Hindi Literature',
        'History',
        'Political Science',
        'Geography',
        'Sociology',
        'Educational Psychology',
        'Teaching Methodology'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core Arts Subjects',
        'Education and Pedagogy Papers',
        'Practical Teaching (School Internships)',
        'Workshops and Seminars',
        'Final Teaching Practice'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Classroom management and teaching skills',
        'Communication and presentation skills',
        'Critical thinking and subject knowledge',
        'Student psychology understanding',
        'Lesson planning and evaluation'
      ]
    },
    {
      label: 'Career Opportunities',
      list: [
        'School Teacher (Secondary & Higher Secondary)',
        'Education Consultant',
        'Academic Coordinator',
        'Content Developer (Educational)',
        'Private Tutor / Coaching Instructor'
      ]
    },
    {
      label: 'Higher Studies Options',
      list: [
        'M.A. (Master of Arts)',
        'M.Ed. (Master of Education)',
        'Competitive Exams (TET, CTET, UPSC, etc.)'
      ]
    },
    {
      label: 'Why Choose B.A. B.Ed.?',
      list: [
        'Dual qualification in one program',
        'Saves time compared to separate degrees',
        'Early entry into teaching profession',
        'Strong foundation in humanities and education'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admissions are based on entrance exams conducted by NTA.'
    }
  ];
}

