Discussion Question
- Frontend Architecture & State Management: Describe how you would architect the frontend to handle complex state (user preferences, content data, navigation focus) across multiple screen types and input methods. How would you structure your components and manage data flow as users navigate with remote controls?

In a real life app I would probably split the store into separate stores for each domain (user, movies) and create dumb presentational components that only print data while some other smart components fetch and manipulate the data from different sources and adapt it into the presentational components.
