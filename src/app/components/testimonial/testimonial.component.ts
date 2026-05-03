import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './testimonial.component.html',
  styleUrls: ['./testimonial.component.css']
})
export class TestimonialComponent {

  testimonials = [
    {
      name: 'Vinay Raika',
      image: 'assets/testimony/testimonial_2.jpeg',
      text: `Vinay Raika 2nd Year: Lord Buddha Institute of Technology and Science (LBITS) is a prestigious institution that stands out for its commitment to providing high-quality education and fostering an environment of innovation and personal growth`
    },
    {
      name: 'Tushar gaur',
      image: 'assets/testimony/testimonial_3.jpeg',
      text: `My self Tushar gaur passout from B.Sc.B.Ed. integrated course of LBITS, RANPUR. Lord Buddha PG College offers a solid B.Ed program with a dedicated faculty and a well-structured curriculum. The college provides essential facilities like a library, well-equipped classrooms, and practical training opportunities. The learning environment is supportive, helping students develop teaching skills effectively. The institution fosters a strong academic foundation. Overall, it's a good choice for aspiring educators looking for quality teacher training`
                  
    },
    {
      name: 'Student',
      image: 'assets/testimony/testimonial_1.jpeg',
      text: `'My journey pursuing a BA B.Ed at Lord Buddha College has been nothing short of phenomenal. From the very beginning, I was embraced by an environment that fostered growth, learning, and unwavering support. The dedicated faculty and compassionate management played a pivotal role in shaping my academic and personal development. I feel truly blessed and privileged to have been nurtured by such exceptional educators in a college that prioritizes holistic growth.`
    },
    {
      name: 'Pravi Jain',
      image: 'assets/testimony/testimonial_4.jpeg',
      text: `I am Pravi jain, student of B.A. - B.Ed at the Lord Buddha Institute of Technology and Science. 
                I think my college life was quite balanced and I made the most out of those years . I would participated in every competition and Attende so many Seminar Lectures. The college has conducted some workshops.
                As a result I gained a lot of exposure, connected with so many peoples and had so much fun in all the events. 
                Weekends in college were all about playing games with friends, discussing about cases , dancing on loud music, discussing the next program/event , gossip about other people in college.
                All over the experience is too good`
    }
  ];
}