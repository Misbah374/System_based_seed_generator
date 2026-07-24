# 🎲 System Dependent Random Number Generator

A simple desktop application built with **Electron.js** that generates random numbers using a **system-dependent approach**. This project was created to understand Electron fundamentals, desktop application development, and application packaging.

## ✨ Features

- Generate random numbers
- Clean and minimal user interface
- Cross-platform desktop application using Electron
- Packaged into a Windows executable (.exe)

## 🛠️ Tech Stack

- Electron.js
- HTML
- CSS
- JavaScript

## 📂 Project Structure

```
random/
├── index.html
├── style.css
├── script.js
├── main.js
├── preload.js
├── package.json
└── README.md
```

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/<your-username>/<repository-name>.git
```

### Move into the project directory

```bash
cd <repository-name>
```

### Install dependencies

```bash
npm install
```

### Run the application

```bash
npm start
```

## 📦 Build Executable

```bash
npx electron-builder
```

The generated executable will be available inside the `dist/` folder.

## 🎯 Purpose

This project was built to:

- Learn Electron fundamentals
- Understand desktop application architecture
- Learn application packaging and distribution
- Explore communication between the Electron main and renderer processes
