# QR Code Generator

A modern, responsive QR code generator web application built with React and TypeScript. Generate QR codes for URLs, text content, and contact information with a beautiful, intuitive interface.

## Features

- **Multi-Type QR Generation**: Support for URLs, plain text, and vCard contact information
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Reliable Generation**: Multiple fallback methods ensure QR codes are always generated
- **Download & Share**: Download QR codes as PNG images or copy data to clipboard
- **Real-time Preview**: See QR codes generate instantly as you type
- **Mobile Friendly**: Fully responsive design works on all devices

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **QR Generation**: QRious library with Google Charts and QR Server fallbacks
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd qr-code-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Check TypeScript types

## Project Structure

```
src/
├── components/          # React components
│   ├── QRGenerator/    # Main QR generator components
│   ├── ui/             # Reusable UI components
│   └── layout/         # Layout components
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles/             # Global styles
```

## Usage

1. **URL QR Codes**: Enter any website URL. The app will automatically add https:// if needed.

2. **Text QR Codes**: Enter any text content. Large amounts of text may make QR codes harder to scan.

3. **Contact QR Codes**: Fill in contact information to generate a vCard QR code that can be scanned to add contacts to phones.

4. **Download**: Click the download button to save QR codes as PNG images.

5. **Copy Data**: Use the copy button to copy the underlying data to your clipboard.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.