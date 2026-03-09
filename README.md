# 🎬 MP4 to WebM Converter

A simple and fast **MP4 to WebM converter that runs entirely in the browser**.

This tool allows users to convert `.mp4` videos into `.webm` format **without uploading files to any server**, ensuring better privacy and faster processing.

Built with **HTML5, JavaScript and MediaRecorder API**.

---

## 🖼 Preview

![Preview](img/preview.png)

---

## 🚀 Features

✅ Convert **MP4 → WebM directly in the browser**

✅ No server upload required

✅ Supports **video + audio**

✅ Real-time conversion progress

✅ Simple and responsive interface

✅ Built with **Bootstrap 5**

✅ 100% client-side processing

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **Bootstrap 5.3**
- **MediaRecorder API**
- **captureStream() API**

---

## 📂 Project Structure

```
mp4-to-webm-converter
│
├── index.html
│
├── css
│ └── style.css
│
├── js
│ └── converter.js
│
├── img
│ └── preview.png
│
├── LICENSE
└── README.md
```

---

## ⚙️ How It Works

The application loads the selected MP4 file into a hidden HTML5 video element.

Using `captureStream()` and the **MediaRecorder API**, the video playback stream is recorded and encoded into **WebM format** in real time.

After the recording finishes, the WebM file becomes available for download.

---

## ▶️ How to Use

1. Open the application in your browser
2. Select an **MP4 video**
3. Click **Convert Video**
4. Wait until the conversion finishes
5. Download your **WebM file**

---

## 🌐 Browser Support

Because the project uses modern browser APIs, it works best in:

| Browser | Support |
|------|------|
| Chrome | ✅ Full |
| Edge | ✅ Full |
| Opera | ✅ Full |
| Firefox | ⚠️ Partial |
| Safari | ❌ Not supported |

---

## 🔒 Privacy

All processing happens **locally in your browser**.

No files are uploaded or stored on any server.

---

## 📄 License

This project is licensed under the **MIT License**.

Feel free to use, modify and distribute.

---

## 👨‍💻 Author

Developed by **Rodrigo Cardoso Babrosa Miranda**

GitHub:
https://github.com/rodrigopensky