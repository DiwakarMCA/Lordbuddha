import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-msc',
  imports: [CommonModule],
  templateUrl: './msc.component.html',
  styleUrl: './msc.component.css'
})
export class MscComponent {
 courseData = [
    {
      label: 'Overview',
      value: `The Master of Science (M.Sc.) is a postgraduate program designed to provide advanced knowledge and specialized skills in scientific disciplines. It focuses on theory, practical application, and research to prepare students for professional and academic careers.`
    },
    {
      label: 'Duration',
      value: '2 Years (4 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        'Bachelor’s degree (B.Sc. or equivalent) from a recognized university',
        'Minimum required percentage as per University of Kota norms',
        'Relevant subject background depending on specialization'
      ]
    },
    {
      label: 'Specializations',
      list: [
        'Botany',
        'Chemistry',
        'Mathematics',
        'Physics',
        'Zoology'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core and Advanced Subjects',
        'Laboratory Work / Practical Sessions',
        'Elective Courses',
        'Seminars and Presentations',
        'Dissertation / Research Project (final year)'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Advanced analytical and problem-solving skills',
        'Research methodology and scientific writing',
        'Technical and laboratory expertise',
        'Data analysis and critical evaluation',
        'Innovation and independent thinking'
      ]
    },
    {
      label: 'Career Opportunities',
      list: [
        'Research Scientist / Analyst',
        'Academician / Lecturer',
        'Laboratory Technician / Manager',
        'Data Analyst / Data Scientist',
        'Pharmaceutical & Biotechnology industries',
        'Environmental & Agricultural sectors',
        'Government and Public Sector jobs'
      ]
    },
    {
      label: 'Higher Studies & Career Growth',
      list: [
        'Ph.D. (Doctor of Philosophy)',
        'Postdoctoral Research',
        'Professional certifications (AI, Machine Learning, etc.)',
        'Teaching and academic careers',
        'Competitive Exams (NET, GATE, UPSC, etc.)'
      ]
    },
    {
      label: 'Why Choose M.Sc.?',
      list: [
        'Specialized and in-depth knowledge',
        'Strong research orientation',
        'High career growth potential',
        'Opportunities in both industry and academia'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admissions are based on University of Kota guidelines.'
    }
  ];
}
