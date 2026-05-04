import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bsc-bed',
  imports: [CommonModule],
  templateUrl: './bsc-bed.component.html',
  styleUrl: './bsc-bed.component.css'
})
export class BscBedComponent {
  courseData = [
    {
      label: 'Overview',
      value: `The B.Sc. B.Ed. is a 4-year integrated program that combines science education with professional teaching training. It is ideal for students interested in teaching science and mathematics at secondary and higher secondary levels.`
    },
    {
      label: 'Duration',
      value: '4 Years (8 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        'Completion of 10+2 with Science stream',
        'Subjects: Physics, Chemistry, Mathematics / Biology'
      ]
    },
    {
      label: 'Subjects & Specializations',
      list: [
        'Physics',
        'Chemistry',
        'Mathematics / Biology',
        'Educational Psychology',
        'Pedagogy of Science and Mathematics'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core Science Subjects',
        'Education and Teaching Methodology',
        'Laboratory Work',
        'School Internship / Teaching Practice',
        'Research Projects and Workshops'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Scientific and analytical thinking',
        'Teaching and classroom management skills',
        'Laboratory and practical expertise',
        'Communication and instructional skills',
        'Problem-solving and evaluation techniques'
      ]
    },
    {
      label: 'Career Opportunities',
      list: [
        'Science / Mathematics Teacher',
        'Lab Instructor',
        'Educational Content Developer',
        'Academic Coordinator',
        'Coaching Institute Faculty'
      ]
    },
    {
      label: 'Higher Studies Options',
      list: [
        'M.Sc. (Master of Science)',
        'M.Ed. (Master of Education)',
        'Research and Ph.D. programs',
        'Competitive Exams (TET, CTET, etc.)'
      ]
    },
    {
      label: 'Why Choose B.Sc. B.Ed.?',
      list: [
        'Integrated science and teaching degree',
        'High demand for science teachers',
        'Strong practical and teaching exposure',
        'Saves one year compared to traditional route'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admissions are based on entrance exams conducted by NTA.'
    }
  ];
}