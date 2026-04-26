import type { LearningResource } from "@/lib/types";

// Curated, verified resources for common tech skills
const RESOURCE_DB: Record<string, LearningResource[]> = {
  "langchain": [
    { title: "LangChain Python Docs", type: "documentation", url: "https://python.langchain.com/docs/introduction/", platform: "Official Docs", estimated_hours: 8, level: "intermediate", free: true },
    { title: "LangChain Crash Course", type: "video", url: "https://www.youtube.com/watch?v=nAmC7SoVLd8", platform: "YouTube", estimated_hours: 2, level: "beginner", free: true },
    { title: "LangChain & Vector Databases in Production", type: "course", url: "https://learn.activeloop.ai/courses/langchain", platform: "Activeloop", estimated_hours: 10, level: "intermediate", free: true },
  ],
  "langgraph": [
    { title: "LangGraph Documentation", type: "documentation", url: "https://langchain-ai.github.io/langgraph/", platform: "Official Docs", estimated_hours: 6, level: "intermediate", free: true },
    { title: "LangGraph Tutorial – Build Agents", type: "video", url: "https://www.youtube.com/watch?v=R-o_a6dvzQM", platform: "YouTube", estimated_hours: 2, level: "intermediate", free: true },
    { title: "LangChain Academy – Intro to LangGraph", type: "course", url: "https://academy.langchain.com/courses/intro-to-langgraph", platform: "LangChain Academy", estimated_hours: 8, level: "intermediate", free: true },
  ],
  "rag": [
    { title: "RAG From Scratch – LangChain", type: "video", url: "https://www.youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x", platform: "YouTube", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Building RAG Applications", type: "tutorial", url: "https://python.langchain.com/docs/tutorials/rag/", platform: "LangChain Docs", estimated_hours: 3, level: "intermediate", free: true },
    { title: "Advanced RAG Techniques", type: "tutorial", url: "https://www.llamaindex.ai/blog/a-cheat-sheet-and-some-recipes-for-building-advanced-rag-rag", platform: "LlamaIndex Blog", estimated_hours: 3, level: "advanced", free: true },
  ],
  "rag pipelines": [
    { title: "RAG From Scratch – LangChain", type: "video", url: "https://www.youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x", platform: "YouTube", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Building RAG Applications", type: "tutorial", url: "https://python.langchain.com/docs/tutorials/rag/", platform: "LangChain Docs", estimated_hours: 3, level: "intermediate", free: true },
  ],
  "vector databases": [
    { title: "Vector Databases Explained", type: "video", url: "https://www.youtube.com/watch?v=dN0lsF2cvm4", platform: "YouTube", estimated_hours: 1, level: "beginner", free: true },
    { title: "Qdrant Documentation", type: "documentation", url: "https://qdrant.tech/documentation/", platform: "Qdrant", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Pinecone Learning Center", type: "tutorial", url: "https://www.pinecone.io/learn/", platform: "Pinecone", estimated_hours: 5, level: "beginner", free: true },
  ],
  "docker": [
    { title: "Docker Official Get Started Guide", type: "documentation", url: "https://docs.docker.com/get-started/", platform: "Official Docs", estimated_hours: 4, level: "beginner", free: true },
    { title: "Docker Tutorial for Beginners – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", platform: "YouTube", estimated_hours: 2, level: "beginner", free: true },
    { title: "Docker & Kubernetes: The Practical Guide", type: "course", url: "https://www.udemy.com/course/docker-kubernetes-the-practical-guide/", platform: "Udemy", estimated_hours: 23, level: "intermediate", free: false },
  ],
  "kubernetes": [
    { title: "Kubernetes Official Docs – Tutorials", type: "documentation", url: "https://kubernetes.io/docs/tutorials/", platform: "Official Docs", estimated_hours: 6, level: "intermediate", free: true },
    { title: "Kubernetes Crash Course – TechWorld with Nana", type: "video", url: "https://www.youtube.com/watch?v=s_o8dwzRlu4", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
  ],
  "lora": [
    { title: "LoRA Paper (Original)", type: "documentation", url: "https://arxiv.org/abs/2106.09685", platform: "arXiv", estimated_hours: 2, level: "advanced", free: true },
    { title: "Fine-tuning LLMs with LoRA – HuggingFace", type: "tutorial", url: "https://huggingface.co/docs/peft/conceptual_guides/lora", platform: "HuggingFace", estimated_hours: 3, level: "intermediate", free: true },
    { title: "Practical LoRA Fine-Tuning Guide", type: "video", url: "https://www.youtube.com/watch?v=eC6Hd1hFvos", platform: "YouTube", estimated_hours: 1, level: "intermediate", free: true },
  ],
  "peft": [
    { title: "PEFT Library Documentation", type: "documentation", url: "https://huggingface.co/docs/peft/index", platform: "HuggingFace", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Parameter Efficient Fine-Tuning Guide", type: "tutorial", url: "https://huggingface.co/blog/peft", platform: "HuggingFace Blog", estimated_hours: 2, level: "intermediate", free: true },
  ],
  "llm fine-tuning": [
    { title: "Fine-tuning LLMs – HuggingFace NLP Course", type: "course", url: "https://huggingface.co/learn/nlp-course/chapter3/1", platform: "HuggingFace", estimated_hours: 6, level: "intermediate", free: true },
    { title: "LLM Fine-tuning with QLoRA", type: "video", url: "https://www.youtube.com/watch?v=Us5ZFp16PaU", platform: "YouTube", estimated_hours: 2, level: "intermediate", free: true },
    { title: "Axolotl – Fine-tuning Framework", type: "documentation", url: "https://github.com/axolotl-ai-cloud/axolotl", platform: "GitHub", estimated_hours: 3, level: "advanced", free: true },
  ],
  "postgresql": [
    { title: "PostgreSQL Official Tutorial", type: "documentation", url: "https://www.postgresql.org/docs/current/tutorial.html", platform: "Official Docs", estimated_hours: 5, level: "beginner", free: true },
    { title: "Learn PostgreSQL – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=qw--VYLpxG4", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
  ],
  "redis": [
    { title: "Redis University – Free Courses", type: "course", url: "https://university.redis.com/", platform: "Redis University", estimated_hours: 6, level: "beginner", free: true },
    { title: "Redis Official Docs – Get Started", type: "documentation", url: "https://redis.io/docs/get-started/", platform: "Official Docs", estimated_hours: 3, level: "beginner", free: true },
  ],
  "celery": [
    { title: "Celery Official Docs – Getting Started", type: "documentation", url: "https://docs.celeryq.dev/en/stable/getting-started/introduction.html", platform: "Official Docs", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Celery with FastAPI Tutorial", type: "tutorial", url: "https://testdriven.io/blog/fastapi-and-celery/", platform: "TestDriven.io", estimated_hours: 2, level: "intermediate", free: true },
  ],
  "github actions": [
    { title: "GitHub Actions Official Docs", type: "documentation", url: "https://docs.github.com/en/actions", platform: "GitHub Docs", estimated_hours: 4, level: "beginner", free: true },
    { title: "GitHub Actions Full Course – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=R8_veQiYBjI", platform: "YouTube", estimated_hours: 2, level: "beginner", free: true },
  ],
  "mlflow": [
    { title: "MLflow Official Documentation", type: "documentation", url: "https://mlflow.org/docs/latest/index.html", platform: "Official Docs", estimated_hours: 4, level: "intermediate", free: true },
    { title: "MLflow Quickstart Tutorial", type: "tutorial", url: "https://mlflow.org/docs/latest/getting-started/intro-quickstart/index.html", platform: "MLflow", estimated_hours: 2, level: "beginner", free: true },
  ],
  "fastapi": [
    { title: "FastAPI Official Tutorial", type: "documentation", url: "https://fastapi.tiangolo.com/tutorial/", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
    { title: "FastAPI Full Course – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=7t2alSnE2-I", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
  ],
  "typescript": [
    { title: "TypeScript Official Handbook", type: "documentation", url: "https://www.typescriptlang.org/docs/handbook/intro.html", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
    { title: "TypeScript Course for Beginners – Academind", type: "video", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", platform: "YouTube", estimated_hours: 3, level: "beginner", free: true },
  ],
  "python": [
    { title: "Python Official Tutorial", type: "documentation", url: "https://docs.python.org/3/tutorial/", platform: "Official Docs", estimated_hours: 8, level: "beginner", free: true },
    { title: "Python for Everybody – Coursera", type: "course", url: "https://www.coursera.org/specializations/python", platform: "Coursera", estimated_hours: 20, level: "beginner", free: false },
  ],
  "java": [
    { title: "Java Programming – MOOC Helsinki", type: "course", url: "https://java-programming.mooc.fi/", platform: "MOOC.fi", estimated_hours: 30, level: "beginner", free: true },
    { title: "Java Tutorial for Beginners – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=grEKMHGYyns", platform: "YouTube", estimated_hours: 3, level: "beginner", free: true },
    { title: "Effective Java (Book)", type: "book", url: "https://www.oreilly.com/library/view/effective-java/9780134686097/", platform: "O'Reilly", estimated_hours: 20, level: "advanced", free: false },
  ],
  "r": [
    { title: "R for Data Science (Book, free online)", type: "book", url: "https://r4ds.hadley.nz/", platform: "Online Book", estimated_hours: 20, level: "beginner", free: true },
    { title: "Introduction to R – DataCamp", type: "course", url: "https://www.datacamp.com/courses/free-introduction-to-r", platform: "DataCamp", estimated_hours: 4, level: "beginner", free: true },
    { title: "R Programming Tutorial – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=_V8eKsto3Ug", platform: "YouTube", estimated_hours: 2, level: "beginner", free: true },
  ],
  "statistics": [
    { title: "Statistics – Khan Academy", type: "tutorial", url: "https://www.khanacademy.org/math/statistics-probability", platform: "Khan Academy", estimated_hours: 15, level: "beginner", free: true },
    { title: "Think Stats (Free Book)", type: "book", url: "https://greenteapress.com/thinkstats2/html/index.html", platform: "Online Book", estimated_hours: 10, level: "intermediate", free: true },
  ],
  "probability": [
    { title: "Probability – Khan Academy", type: "tutorial", url: "https://www.khanacademy.org/math/statistics-probability/probability-library", platform: "Khan Academy", estimated_hours: 10, level: "beginner", free: true },
    { title: "Introduction to Probability – MIT OpenCourseWare", type: "course", url: "https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/", platform: "MIT OCW", estimated_hours: 20, level: "intermediate", free: true },
  ],
  "mathematics": [
    { title: "Mathematics for Machine Learning – Coursera", type: "course", url: "https://www.coursera.org/specializations/mathematics-machine-learning", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
    { title: "3Blue1Brown – Linear Algebra", type: "video", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
    { title: "3Blue1Brown – Calculus", type: "video", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", platform: "YouTube", estimated_hours: 3, level: "beginner", free: true },
  ],
  "math": [
    { title: "Mathematics for Machine Learning – Coursera", type: "course", url: "https://www.coursera.org/specializations/mathematics-machine-learning", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
    { title: "3Blue1Brown – Linear Algebra", type: "video", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
    { title: "3Blue1Brown – Calculus", type: "video", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", platform: "YouTube", estimated_hours: 3, level: "beginner", free: true },
  ],
  "algorithms": [
    { title: "Algorithms Specialization – Stanford (Coursera)", type: "course", url: "https://www.coursera.org/specializations/algorithms", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
    { title: "Algorithms – MIT OpenCourseWare", type: "course", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", platform: "MIT OCW", estimated_hours: 30, level: "intermediate", free: true },
    { title: "NeetCode – Algorithm Roadmap", type: "tutorial", url: "https://neetcode.io/roadmap", platform: "NeetCode", estimated_hours: 20, level: "intermediate", free: true },
  ],
  "data structures": [
    { title: "Data Structures – CS50 (Harvard)", type: "course", url: "https://cs50.harvard.edu/x/", platform: "Harvard / edX", estimated_hours: 20, level: "beginner", free: true },
    { title: "Data Structures Easy to Advanced – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=RBSGKlAvoiM", platform: "YouTube", estimated_hours: 8, level: "intermediate", free: true },
  ],
  "data modeling": [
    { title: "Database Design – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=ztHopE5Wnpc", platform: "YouTube", estimated_hours: 3, level: "beginner", free: true },
    { title: "Data Modeling Fundamentals – DataCamp", type: "course", url: "https://www.datacamp.com/courses/data-modeling-concepts", platform: "DataCamp", estimated_hours: 4, level: "beginner", free: false },
  ],
  "software architecture": [
    { title: "Software Architecture & Design – Udacity", type: "course", url: "https://www.udacity.com/course/software-architecture-design--ud821", platform: "Udacity", estimated_hours: 8, level: "intermediate", free: true },
    { title: "Clean Architecture (Book)", type: "book", url: "https://www.amazon.com/Clean-Architecture-Craftsmans-Software-Structure/dp/0134494164", platform: "Book", estimated_hours: 12, level: "advanced", free: false },
    { title: "System Design Primer", type: "documentation", url: "https://github.com/donnemartin/system-design-primer", platform: "GitHub", estimated_hours: 15, level: "intermediate", free: true },
  ],
  "machine learning": [
    { title: "Machine Learning Specialization – Coursera (Andrew Ng)", type: "course", url: "https://www.coursera.org/specializations/machine-learning-introduction", platform: "Coursera", estimated_hours: 40, level: "beginner", free: false },
    { title: "Fast.ai – Practical Deep Learning", type: "course", url: "https://course.fast.ai/", platform: "Fast.ai", estimated_hours: 30, level: "intermediate", free: true },
    { title: "Hands-On ML with scikit-learn & TensorFlow (Book)", type: "book", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/", platform: "O'Reilly", estimated_hours: 30, level: "intermediate", free: false },
  ],
  "aws": [
    { title: "AWS Skill Builder – Free Training", type: "course", url: "https://skillbuilder.aws/", platform: "AWS", estimated_hours: 10, level: "beginner", free: true },
  ],
  "langsmith": [
    { title: "LangSmith Documentation", type: "documentation", url: "https://docs.smith.langchain.com/", platform: "Official Docs", estimated_hours: 3, level: "intermediate", free: true },
    { title: "LangSmith Walkthrough", type: "video", url: "https://www.youtube.com/watch?v=tFXm5ijih98", platform: "YouTube", estimated_hours: 1, level: "intermediate", free: true },
  ],
  "data science": [
    { title: "Data Science Specialization – Coursera (Johns Hopkins)", type: "course", url: "https://www.coursera.org/specializations/jhu-data-science", platform: "Coursera", estimated_hours: 50, level: "beginner", free: false },
    { title: "Kaggle Learn – Free Data Science Courses", type: "course", url: "https://www.kaggle.com/learn", platform: "Kaggle", estimated_hours: 15, level: "beginner", free: true },
    { title: "Python Data Science Handbook (Free Online)", type: "book", url: "https://jakevdp.github.io/PythonDataScienceHandbook/", platform: "Online Book", estimated_hours: 20, level: "intermediate", free: true },
  ],
  "software engineering": [
    { title: "The Missing Semester of Your CS Education – MIT", type: "course", url: "https://missing.csail.mit.edu/", platform: "MIT", estimated_hours: 10, level: "beginner", free: true },
    { title: "System Design Primer", type: "documentation", url: "https://github.com/donnemartin/system-design-primer", platform: "GitHub", estimated_hours: 15, level: "intermediate", free: true },
    { title: "Clean Code Summary", type: "tutorial", url: "https://gist.github.com/wojteklu/73f6214cf317342d98ec943361ae4be2", platform: "GitHub", estimated_hours: 3, level: "intermediate", free: true },
  ],
  "pytorch": [
    { title: "PyTorch Official Tutorials", type: "documentation", url: "https://pytorch.org/tutorials/", platform: "Official Docs", estimated_hours: 10, level: "beginner", free: true },
    { title: "Deep Learning with PyTorch – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=V_xro1bcAuA", platform: "YouTube", estimated_hours: 6, level: "intermediate", free: true },
  ],
  "tensorflow": [
    { title: "TensorFlow Official Tutorials", type: "documentation", url: "https://www.tensorflow.org/tutorials", platform: "Official Docs", estimated_hours: 8, level: "beginner", free: true },
    { title: "TensorFlow Developer Certificate Prep", type: "course", url: "https://www.coursera.org/professional-certificates/tensorflow-in-practice", platform: "Coursera", estimated_hours: 16, level: "intermediate", free: false },
  ],
  "linear algebra": [
    { title: "Essence of Linear Algebra – 3Blue1Brown", type: "video", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
    { title: "Linear Algebra – Khan Academy", type: "tutorial", url: "https://www.khanacademy.org/math/linear-algebra", platform: "Khan Academy", estimated_hours: 20, level: "beginner", free: true },
    { title: "Mathematics for Machine Learning: Linear Algebra – Coursera", type: "course", url: "https://www.coursera.org/learn/linear-algebra-machine-learning", platform: "Coursera", estimated_hours: 25, level: "intermediate", free: false },
  ],
  "statistical analysis": [
    { title: "Statistics and Probability – Khan Academy", type: "tutorial", url: "https://www.khanacademy.org/math/statistics-probability", platform: "Khan Academy", estimated_hours: 15, level: "beginner", free: true },
    { title: "Statistics with Python Specialization – Coursera", type: "course", url: "https://www.coursera.org/specializations/statistics-with-python", platform: "Coursera", estimated_hours: 30, level: "intermediate", free: false },
    { title: "Think Stats (Free Book)", type: "book", url: "https://greenteapress.com/thinkstats2/html/index.html", platform: "Online Book", estimated_hours: 10, level: "intermediate", free: true },
  ],
  "deep learning": [
    { title: "Deep Learning Specialization – Coursera (Andrew Ng)", type: "course", url: "https://www.coursera.org/specializations/deep-learning", platform: "Coursera", estimated_hours: 60, level: "intermediate", free: false },
    { title: "Fast.ai – Practical Deep Learning for Coders", type: "course", url: "https://course.fast.ai/", platform: "Fast.ai", estimated_hours: 30, level: "intermediate", free: true },
    { title: "Neural Networks: Zero to Hero – Andrej Karpathy", type: "video", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", platform: "YouTube", estimated_hours: 10, level: "intermediate", free: true },
  ],
  "reinforcement learning": [
    { title: "Spinning Up in Deep RL – OpenAI", type: "documentation", url: "https://spinningup.openai.com/en/latest/", platform: "OpenAI", estimated_hours: 15, level: "intermediate", free: true },
    { title: "Reinforcement Learning Specialization – Coursera", type: "course", url: "https://www.coursera.org/specializations/reinforcement-learning", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
    { title: "Hugging Face Deep RL Course", type: "course", url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction", platform: "HuggingFace", estimated_hours: 20, level: "intermediate", free: true },
  ],
  "nlp": [
    { title: "HuggingFace NLP Course", type: "course", url: "https://huggingface.co/learn/nlp-course/chapter1/1", platform: "HuggingFace", estimated_hours: 15, level: "intermediate", free: true },
    { title: "Natural Language Processing Specialization – Coursera", type: "course", url: "https://www.coursera.org/specializations/natural-language-processing", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
  ],
  "natural language processing": [
    { title: "HuggingFace NLP Course", type: "course", url: "https://huggingface.co/learn/nlp-course/chapter1/1", platform: "HuggingFace", estimated_hours: 15, level: "intermediate", free: true },
    { title: "Natural Language Processing Specialization – Coursera", type: "course", url: "https://www.coursera.org/specializations/natural-language-processing", platform: "Coursera", estimated_hours: 40, level: "intermediate", free: false },
  ],
  "computer vision": [
    { title: "CS231n: Deep Learning for Computer Vision – Stanford", type: "course", url: "http://cs231n.stanford.edu/", platform: "Stanford", estimated_hours: 40, level: "advanced", free: true },
    { title: "OpenCV Python Tutorial – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=oXlwWbU8l2o", platform: "YouTube", estimated_hours: 4, level: "beginner", free: true },
  ],
  "ai/ml frameworks": [
    { title: "PyTorch Official Tutorials", type: "documentation", url: "https://pytorch.org/tutorials/", platform: "Official Docs", estimated_hours: 10, level: "beginner", free: true },
    { title: "TensorFlow Official Tutorials", type: "documentation", url: "https://www.tensorflow.org/tutorials", platform: "Official Docs", estimated_hours: 8, level: "beginner", free: true },
    { title: "Scikit-learn Documentation & Tutorials", type: "documentation", url: "https://scikit-learn.org/stable/tutorial/index.html", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
  ],
  "scikit-learn": [
    { title: "Scikit-learn Documentation & Tutorials", type: "documentation", url: "https://scikit-learn.org/stable/tutorial/index.html", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
    { title: "Machine Learning with scikit-learn – DataCamp", type: "course", url: "https://www.datacamp.com/courses/supervised-learning-with-scikit-learn", platform: "DataCamp", estimated_hours: 10, level: "beginner", free: false },
  ],
  "big data": [
    { title: "Big Data Specialization – Coursera (UCSD)", type: "course", url: "https://www.coursera.org/specializations/big-data", platform: "Coursera", estimated_hours: 30, level: "beginner", free: false },
    { title: "Apache Spark with Python – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=_C8kWso4ne4", platform: "YouTube", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Kaggle Learn – Data Cleaning", type: "tutorial", url: "https://www.kaggle.com/learn/data-cleaning", platform: "Kaggle", estimated_hours: 4, level: "beginner", free: true },
  ],
  "big data sets": [
    { title: "Big Data Specialization – Coursera (UCSD)", type: "course", url: "https://www.coursera.org/specializations/big-data", platform: "Coursera", estimated_hours: 30, level: "beginner", free: false },
    { title: "Apache Spark with Python – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=_C8kWso4ne4", platform: "YouTube", estimated_hours: 4, level: "intermediate", free: true },
    { title: "Kaggle Learn – Data Manipulation with Pandas", type: "tutorial", url: "https://www.kaggle.com/learn/pandas", platform: "Kaggle", estimated_hours: 4, level: "beginner", free: true },
  ],
  "data streams": [
    { title: "Apache Kafka Documentation – Getting Started", type: "documentation", url: "https://kafka.apache.org/documentation/#gettingStarted", platform: "Apache Kafka", estimated_hours: 6, level: "intermediate", free: true },
    { title: "Apache Kafka for Beginners – Confluent", type: "tutorial", url: "https://developer.confluent.io/courses/apache-kafka/events/", platform: "Confluent", estimated_hours: 5, level: "beginner", free: true },
    { title: "Stream Processing with Apache Flink", type: "documentation", url: "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/", platform: "Official Docs", estimated_hours: 8, level: "intermediate", free: true },
  ],
  "sql": [
    { title: "SQL Tutorial – W3Schools", type: "tutorial", url: "https://www.w3schools.com/sql/", platform: "W3Schools", estimated_hours: 6, level: "beginner", free: true },
    { title: "SQL for Data Science – Coursera", type: "course", url: "https://www.coursera.org/learn/sql-for-data-science", platform: "Coursera", estimated_hours: 15, level: "beginner", free: false },
    { title: "SQLZoo – Interactive SQL", type: "tutorial", url: "https://sqlzoo.net/wiki/SQL_Tutorial", platform: "SQLZoo", estimated_hours: 8, level: "beginner", free: true },
  ],
  "pandas": [
    { title: "Pandas Official Getting Started Guide", type: "documentation", url: "https://pandas.pydata.org/docs/getting_started/index.html", platform: "Official Docs", estimated_hours: 5, level: "beginner", free: true },
    { title: "Kaggle Learn – Pandas", type: "tutorial", url: "https://www.kaggle.com/learn/pandas", platform: "Kaggle", estimated_hours: 4, level: "beginner", free: true },
  ],
  "numpy": [
    { title: "NumPy Official Quickstart", type: "documentation", url: "https://numpy.org/doc/stable/user/quickstart.html", platform: "Official Docs", estimated_hours: 4, level: "beginner", free: true },
    { title: "NumPy Crash Course – freeCodeCamp", type: "video", url: "https://www.youtube.com/watch?v=QUT1VHiLmmI", platform: "YouTube", estimated_hours: 1, level: "beginner", free: true },
  ],
  "communication skills": [
    { title: "Communication Skills – Coursera (University of Colorado)", type: "course", url: "https://www.coursera.org/specializations/communication", platform: "Coursera", estimated_hours: 20, level: "beginner", free: false },
    { title: "Technical Presentation Skills – edX", type: "course", url: "https://www.edx.org/learn/communication", platform: "edX", estimated_hours: 10, level: "beginner", free: true },
    { title: "The Pyramid Principle (Book Summary)", type: "tutorial", url: "https://www.google.com/search?q=pyramid+principle+communication+summary", platform: "Various", estimated_hours: 2, level: "beginner", free: true },
  ],
  "react": [
    { title: "React Official Docs – Quick Start", type: "documentation", url: "https://react.dev/learn", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
    { title: "Full Stack Open – React", type: "course", url: "https://fullstackopen.com/en/", platform: "University of Helsinki", estimated_hours: 20, level: "intermediate", free: true },
  ],
  "node.js": [
    { title: "Node.js Official Guides", type: "documentation", url: "https://nodejs.org/en/docs/guides", platform: "Official Docs", estimated_hours: 5, level: "beginner", free: true },
    { title: "The Odin Project – NodeJS", type: "course", url: "https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs", platform: "The Odin Project", estimated_hours: 25, level: "intermediate", free: true },
  ],
  "next.js": [
    { title: "Next.js Official Learn Course", type: "documentation", url: "https://nextjs.org/learn", platform: "Official Docs", estimated_hours: 8, level: "beginner", free: true },
    { title: "Next.js Crash Course – Traversy Media", type: "video", url: "https://www.youtube.com/watch?v=mTz0GXj8NN0", platform: "YouTube", estimated_hours: 2, level: "beginner", free: true },
  ],
  "algorithmic models": [
    { title: "Machine Learning Specialization – Coursera (Andrew Ng)", type: "course", url: "https://www.coursera.org/specializations/machine-learning-introduction", platform: "Coursera", estimated_hours: 40, level: "beginner", free: false },
    { title: "Scikit-learn Documentation & Tutorials", type: "documentation", url: "https://scikit-learn.org/stable/tutorial/index.html", platform: "Official Docs", estimated_hours: 6, level: "beginner", free: true },
    { title: "StatQuest – Machine Learning", type: "video", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF", platform: "YouTube", estimated_hours: 8, level: "beginner", free: true },
  ],
};

function normalize(skill: string): string {
  return skill.toLowerCase().trim();
}

// Generate a real search URL for any skill + resource type — always works, never 404s
export function getSearchUrl(skill: string, type: string): string {
  const q = encodeURIComponent(skill);
  switch (type) {
    case "video":
      return `https://www.youtube.com/results?search_query=learn+${q}+tutorial`;
    case "course":
      return `https://www.coursera.org/search?query=${q}`;
    case "documentation":
      return `https://www.google.com/search?q=${q}+official+documentation`;
    case "book":
      return `https://www.google.com/search?q=${q}+best+book+for+beginners`;
    case "tutorial":
    default:
      return `https://www.google.com/search?q=learn+${q}+tutorial+for+beginners`;
  }
}

export function getCuratedResources(skill: string): LearningResource[] | null {
  const key = normalize(skill);

  // 1. Exact match first
  if (RESOURCE_DB[key]) return RESOURCE_DB[key];

  // 2. Partial match — only if skill is longer than 2 chars to avoid "r" matching "langgraph" etc.
  if (key.length > 2) {
    for (const dbKey of Object.keys(RESOURCE_DB)) {
      if (dbKey.length > 2 && (key.includes(dbKey) || dbKey.includes(key))) {
        return RESOURCE_DB[dbKey];
      }
    }
  }

  return null;
}
