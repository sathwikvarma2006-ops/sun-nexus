export const projectsData = [
    {
      id: 1,
      name: "Smart Attendance System",
      tagline: "An AI-powered attendance tracking system using facial recognition for accurate and automated record-keeping.",
      icon: "📷",
      image: "attendanc.webp", // Add the correct image path
      description:
        "Traditional attendance systems are prone to manual errors, proxy attendance, and inefficiency. This AI-driven Smart Attendance System eliminates these issues by using advanced facial recognition to mark attendance in real-time.",
      details: `It utilizes a machine learning model trained with facial datasets to detect and verify faces with high accuracy.
  
  The system is built using Flask for seamless integration between the front-end UI and the machine learning model, while SQLite handles attendance records efficiently. The platform enables automated attendance tracking, admin-controlled registrations, real-time monitoring, and CSV export of attendance logs. Institutions such as schools, universities, and offices can integrate this system to enhance efficiency, security, and transparency.
  
  Additionally, it can be extended for multi-location attendance tracking, employee management, or exam proctoring by integrating with cloud-based storage and analytics tools.`,
    },
    {
      id: 2,
      name: "Real-Time Object Detection",
      tagline:
        "A deep learning-based AI vision system capable of detecting and classifying objects in live video streams with high accuracy.",
      icon: "🎯",
      image: "object.jpg",
      description:
        "This project implements YOLO (You Only Look Once) and SSD (Single Shot Detector) models to detect multiple objects in real-time. It processes video feeds from various sources to identify objects such as vehicles, pedestrians, and more.",
      details: `Applications include security surveillance, autonomous vehicles, smart retail analytics, and industrial safety monitoring. The model is optimized for low-latency processing, ensuring it delivers instant, actionable insights.
  
  It can be further enhanced with edge computing for faster detection and reduced reliance on cloud-based processing.`,
    },
    {
      id: 3,
      name: "Smart Traffic Management Using IoT",
      tagline:
        "An intelligent IoT-based traffic control system that optimizes signal timings dynamically using real-time traffic analysis.",
      icon: "🚦",
      image: "traffic.jpg",
      description:
        "This IoT-integrated smart traffic management system collects real-time data from sensors, cameras, and GPS feeds to analyze congestion patterns and adjust traffic signal timings dynamically.",
      details: `The system reduces unnecessary wait times at intersections, prioritizes emergency vehicles, and provides live traffic insights. It can be integrated with AI-driven predictive analytics to forecast congestion and suggest alternative routes.
  
  By leveraging cloud connectivity, traffic data can be stored for urban planning improvements. Governments and city planners can use this system to enhance traffic efficiency, reduce carbon emissions, and improve public safety.`,
    },
    {
      id: 4,
      name: "Emotion Recognition Using Facial Expressions",
      tagline:
        "An AI-powered system that detects and classifies human emotions in real-time using computer vision and deep learning.",
      icon: "😊",
      image: "emotion.jpeg",
      description:
        "This project leverages convolutional neural networks (CNNs) and OpenCV to analyze facial features and classify emotions such as happiness, sadness, anger, fear, and surprise.",
      details: `The system can be deployed in various fields, including mental health assessments, customer experience analysis, gaming, and AI-driven marketing strategies.
  
  By integrating with human-computer interaction (HCI) systems, this technology allows businesses to measure customer engagement, improve personalized recommendations, and enhance user experience. Additionally, it can be used in therapy and wellness applications to assess emotional states and provide data-driven insights into mental well-being.
  
  This project showcases the potential of AI in understanding human emotions, paving the way for more intuitive and empathetic AI systems.`,
    },
    {
      id: 5,
      name: "Automated Timetable Management System",
      tagline:
        "A smart scheduling system that generates optimized timetables for educational institutions based on faculty and student availability.",
      icon: "📅",
      image: "timetable.png",
      description:
        "Managing timetables manually is time-consuming and often results in conflicts, inefficiencies, and scheduling overlaps. This AI-based system generates conflict-free schedules efficiently.",
      details: `The system takes into account faculty availability, course requirements, room capacities, and time constraints, ensuring an efficient and balanced distribution of lectures.
  
  Admins can modify schedules easily, while students and faculty can access personalized timetables via a user-friendly dashboard.
  
  By leveraging AI-driven scheduling, institutions can reduce administrative workload, improve resource utilization, and enhance the overall learning experience. Additional features like real-time updates, notifications, and cloud synchronization make this system an indispensable tool for modern education management.`,
    },
  ];
  