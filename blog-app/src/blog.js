import React from 'react';
import posts from './blogdata'; // Ensure this matches your data file's path
import './App.css';

const Blog = () => {
    return (
        <div>
            <h1>Suvetha</h1>
            <div className="blog-container">
                {posts.map(post => (
                    <div key={post.id} className="blog-post">
                        <img src={post.image} alt={post.title} className="blog-image" />
                        <h2 className="blog-title">{post.title}</h2>
                        
                    </div>
                ))}
            </div>
            
            {/* Additional content below the blog posts */}
            <div className="extra-content">
                <h2>About Me</h2>
                <p>Hello! My name is Suvetha. I am a developer who loves learning new things and sharing knowledge with others. I started coding at a young age and have grown my skills in various programming languages over the years.

My main focus is on front-end development, where I enjoy creating user-friendly and interactive websites. I believe in teamwork and often collaborate with others to bring ideas to life. I’m always eager to take on new challenges and push my creative boundaries.

In addition to my technical skills, I have a passion for design and user experience. I enjoy exploring how users interact with technology and strive to create intuitive interfaces that enhance their experience.

Outside of coding, I have a variety of interests. I love reading books on personal development and technology trends, hiking in nature to clear my mind, and trying out new recipes in the kitchen. I also enjoy volunteering at local tech meetups and workshops, where I can connect with like-minded individuals and share my knowledge.

I’m excited about the future of technology and how it can improve our lives. If you’d like to connect or collaborate on exciting projects, feel free to reach out!</p>
                
            </div>
            <div className="extra-content2">
                <h2>Skills</h2>
                <p>
Absolutely! Here’s the "Skills" section in paragraph form:

Skills

I have a diverse set of skills that I continually work to improve. My primary programming language is JavaScript, and I have a solid understanding of its modern features, which I use to create dynamic and interactive web applications. I’m proficient in HTML and CSS, allowing me to develop well-structured and visually appealing websites, with a focus on responsive design to ensure they look great on all devices.

In addition to front-end development, I have experience with Python, which I’ve utilized for web development, data analysis, and automation tasks. I enjoy working with frameworks like Flask and Django to build robust back-end applications. I am also familiar with Git for version control, which helps me collaborate effectively with other developers and manage code changes seamlessly.

I have a strong grasp of APIs and RESTful services, enabling me to integrate third-party functionalities into my projects and enhance overall application performance. Problem-solving is a passion of mine; I thrive on tackling complex challenges and optimizing code for better efficiency.

Alongside my technical skills, I value strong communication and teamwork. I believe that open dialogue fosters collaboration and leads to better project outcomes. I’m always eager to learn from others and grow through constructive feedback. Currently, I’m exploring topics like TypeScript, cloud computing, and user experience design to further expand my expertise. If you’re interested in connecting or collaborating, I’d love to hear from you!

</p>
                
            </div>
            <div className="extra-content3"> 
                <h2>Contacts</h2>
                <p>I’m always open to connecting with new people and exploring collaboration opportunities. Whether you have a question about my work, want to discuss a project, or simply wish to connect, feel free to reach out! You can find me on various social media platforms where I actively engage with the tech community.

For professional inquiries, you can contact me via email at [your-email@example.com]. I strive to respond promptly and love discussing new ideas and potential collaborations. Additionally, you can connect with me on LinkedIn, where I share updates on my projects and insights from my learning journey.

If you prefer more casual conversations, I’m available on Twitter, where I share my thoughts on tech trends, programming, and personal development. I also enjoy participating in local meetups and tech events, so if you’re in the area, let’s connect in person!

I look forward to hearing from you and exploring how we can work together or simply exchange ideas!

Feel free to adjust any contact details or platforms to reflect your actual information!</p>
                
            </div>
        </div>
    );
};

export default Blog;
