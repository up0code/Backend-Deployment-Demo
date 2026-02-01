# Backend Deployment Project

This is a simple Node.js backend application using Express.js, designed for deployment demonstrations.

## Features

- Basic Express server setup
- User routes with sample data
- Environment variable configuration
- Ready for deployment to platforms like Heroku, Vercel, or Docker

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies

## Running Locally

- Development: `npm run dev`
- Production: `npm start`

The server will run on port 5000 by default (configurable via `.env`).

## API Endpoints

- `GET /` - Health check
- `GET /api/users` - Get sample users

## Deployment

### Environment Variables

Ensure the following are set in your deployment environment:

- `PORT` - Server port (defaults to 5000)
- `NODE_ENV` - Environment (development/production)

### Docker Deployment

1. Build the image: `docker build -t backend-deployment .`
2. Run the container: `docker run -p 5000:5000 backend-deployment`

### Cloud Platforms

- **Heroku**: Push to Heroku Git, set config vars
- **Vercel**: Connect repo, set environment variables
- **Railway/AWS/etc.**: Follow platform-specific guides

## Troubleshooting

- Ensure Node.js version >= 14
- Check environment variables are loaded
- Verify port availability