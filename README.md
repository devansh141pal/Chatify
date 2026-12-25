<!-- cspell:words Chatify -->

# Chatify

Chatify is a full-stack, real-time chat application for creating conversations and exchanging messages through a responsive web interface.

## Features

- User registration, sign-in, and authenticated sessions
- Real-time, one-to-one messaging
- Conversation creation and management
- Text message sending and receiving
- Responsive layouts for desktop and mobile devices

## Tech Stack

- Frontend: JavaScript web application
- Backend: Node.js
- Database: Configured database service
- Authentication: Session or token-based authentication

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A configured database
- Required application and authentication credentials

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd Chatify
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create an environment file and configure the variables listed below.

4. Start the development server:

   ```bash
   npm run dev
   ```

## Environment Variables

Create the environment file required by the application and configure:

- `DATABASE_URL` — database connection string
- Authentication secrets and credentials
- Application, client, and server URLs
- Any additional environment variables required by the selected services

## Available Scripts

```bash
npm run dev
npm run build
npm run start
```

## Project Status

The core chat workflow is complete and functional: users can create accounts, sign in, create conversations, and exchange messages in real time.

## Contributing

Contributions are welcome. Please open an issue to discuss major changes before submitting a pull request.

## License

License information is not currently specified.
