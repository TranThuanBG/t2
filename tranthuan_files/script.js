function showMore() {
    const moreInfo = document.getElementById("more-info");
    moreInfo.style.display = moreInfo.style.display === "none" ? "block" : "none";
}

function toggleContact() {
    const contactInfo = document.getElementById("contact-info");
    contactInfo.style.display =
        contactInfo.style.display === "none" ? "block" : "none";
}

let lastX = 0;
let lastY = 0;
let lastTime = 0;

document.addEventListener("mousemove", function(e) {
    const now = Date.now();

    // Kiểm tra di chuyển thật
    const moved =
        Math.abs(e.clientX - lastX) > 2 || Math.abs(e.clientY - lastY) > 2;

    // Giới hạn thời gian tạo bong bóng: tối thiểu 50ms mới cho tạo 1 lần
    if (moved && now - lastTime > 50) {
        lastX = e.clientX;
        lastY = e.clientY;
        lastTime = now;

        const bubble = document.createElement("span");
        bubble.classList.add("bubble-light");

        // Màu ngẫu nhiên (tùy thích)
        const colors = ["#ff66cc", "#66ccff", "#ffff66", "#99ff99", "#ff9966"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        bubble.style.background = color;

        bubble.style.left = e.clientX + "px";
        bubble.style.top = e.clientY + "px";

        document.body.appendChild(bubble);

        setTimeout(() => {
            bubble.remove();
        }, 800);
    }
});

function createAutoBubble() {
    const bubble = document.createElement("span");
    bubble.classList.add("auto-bubble");

    // Vị trí ngẫu nhiên ngang màn hình
    bubble.style.left = Math.random() * window.innerWidth + "px";

    // Kích thước ngẫu nhiên
    const size = Math.random() * 10 + 5;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    // Màu sắc ngẫu nhiên (nếu muốn)
    const colors = ["#ffffff44", "#ff99cc55", "#99ccff44", "#ffff9955"];
    bubble.style.background = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 4000);
}

// Tạo bong bóng mỗi 100ms
setInterval(createAutoBubble, 100);

document.addEventListener("click", function(e) {
    const ripple = document.createElement("div");
    ripple.className = "click-ripple";
    ripple.style.left = e.clientX + "px";
    ripple.style.top = e.clientY + "px";
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
});





//bắt đầu sửa

document.addEventListener("DOMContentLoaded", function() {
    var btn12 = document.getElementById("BUTTON12");
    var popup2 = document.getElementById("POPUP2");

    if (btn12 && popup2) {
        // Ẩn popup mặc định
        popup2.style.display = "none";

        // Khi click nút "XÁC NHẬN THAM DỰ"
        btn12.addEventListener("click", function() {
            popup2.style.display = "block";
        });

        // Khi click ra ngoài thì đóng popup
        popup2.addEventListener("click", function(e) {
            if (e.target === popup2) {
                popup2.style.display = "none";
            }
        });
    }
});



// . JS để đóng popup khi click vào nút X JS để đóng popup khi click vào nút X
document.addEventListener("DOMContentLoaded", function() {
    var closeBtn = document.getElementById("CLOSE_POPUP");
    var popup2 = document.getElementById("POPUP2");

    if (closeBtn && popup2) {
        closeBtn.addEventListener("click", function() {
            popup2.style.display = "none";
        });
    }
});


// ẢNH MỪNG CƯỚI
document.addEventListener("DOMContentLoaded", function() {
    var btn13 = document.getElementById("BUTTON13");
    var popupQR = document.getElementById("POPUP_QR");
    var closeQR = document.getElementById("CLOSE_QR");

    if (btn13 && popupQR && closeQR) {
        // Mở popup khi bấm "GỬI MỪNG CƯỚI"
        btn13.addEventListener("click", function() {
            popupQR.style.display = "flex";
        });

        // Đóng khi bấm nút X
        closeQR.addEventListener("click", function() {
            popupQR.style.display = "none";
        });

        // Đóng khi bấm ra ngoài
        popupQR.addEventListener("click", function(e) {
            if (e.target === popupQR) {
                popupQR.style.display = "none";
            }
        });
    }
});

// gửi ngay xác nhận tham dự
// Bắt sự kiện submit form popup
// document.addEventListener("DOMContentLoaded", function() {
//     const form = document.querySelector("#FORM3 form");

//     if (form) {
//         form.addEventListener("submit", function(e) {
//             e.preventDefault();

//             const data = {
//                 name: form.form_item10.value,
//                 relation: form.form_item11.value,
//                 message: form.form_item12.value,
//                 xacnhan: form.form_item13.value
//             };

//             fetch("https://script.google.com/macros/s/AKfycbyzk7PzgkGceEzFM_AmUMQ5V3TqpdQE6o8Qn9NBwOlG4jAnCyl4PYA3V90y4uwo4P77uA/exec", {
//                     method: "POST",
//                     body: JSON.stringify(data)
//                 })
//                 .then((res) => res.text())
//                 .then((txt) => {
//                     alert("Gửi thành công!");
//                     form.reset(); // xóa dữ liệu cũ
//                     const closeBtn = document.getElementById("CLOSE_POPUP");
//                     if (closeBtn) closeBtn.click(); // đóng popup
//                 })
//                 .catch((err) => alert("Lỗi: " + err));
//         });
//     }
// });

document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("#FORM3 form");

    if (!form) return;

    form.addEventListener("submit", async function(e) {
        e.preventDefault();

        // Lấy dữ liệu từ form
        const formData = {
            name: form.form_item10.value,
            relation: form.form_item11.value,
            message: form.form_item12.value,
            xacnhan: form.form_item13.value
        };

        // Lấy thông tin thiết bị & trình duyệt
        const deviceInfo = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            cookiesEnabled: navigator.cookieEnabled
        };

        // Lấy thông tin màn hình
        const screenInfo = {
            width: window.screen.width,
            height: window.screen.height,
            colorDepth: window.screen.colorDepth
        };

        // Lấy URL hiện tại và referer
        const pageInfo = {
            currentURL: window.location.href,
            referrer: document.referrer
        };

        // Lấy IP người dùng
        let ipInfo = { ip: "Không xác định" };
        try {
            const res = await fetch("https://api.ipify.org?format=json");
            const data = await res.json();
            ipInfo.ip = data.ip;
        } catch (err) {
            console.warn("Không lấy được IP:", err);
        }

        // Tổng hợp dữ liệu
        const dataToSend = {
            ...formData,
            device: deviceInfo,
            screen: screenInfo,
            page: pageInfo,
            ip: ipInfo
        };

        // Gửi dữ liệu lên Google Apps Script
        fetch("https://script.google.com/macros/s/AKfycbzvMBD_BTYwBxns2MWjkWOAjwmy9yQ7slki8WoKoyTo0Um-CBMw3pZgfQqivxVBfAXfeA/exec", {
                method: "POST",
                body: JSON.stringify(dataToSend)
            })
            .then(res => res.text())
            .then(txt => {
                alert("Gửi thành công!");
                form.reset(); // xóa dữ liệu cũ
                const closeBtn = document.getElementById("CLOSE_POPUP");
                if (closeBtn) closeBtn.click(); // đóng popup
            })
            .catch(err => alert("Lỗi gửi form: " + err));
    });
});


//SAVE THE DATE

document.addEventListener("DOMContentLoaded", function() {
    const text = document.getElementById("rainbowText");

    // Thêm CSS động
    const style = document.createElement("style");
    style.innerHTML = `
    @keyframes rainbowMove {
      0% { background-position: 0% 50%; }
      100% { background-position: 100% 50%; }
    }

    #rainbowText {
      font-size: 40px;
      font-weight: bold;
      text-align: center;

      background: linear-gradient(
        90deg,
        red,
        orange,
        yellow,
        green,
        cyan,
        blue,
        violet,
        red
      );
      background-size: 200% 100%;   /* rất quan trọng */
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;

      animation: rainbowMove 1s linear infinite;
      white-space: nowrap;
      display: inline-block;
    }
  `;
    document.head.appendChild(style);
});


//hiệu ứng trái tim rơi
function randomColor() {
    // Chủ yếu tông đỏ, thêm vài hồng
    const colors = [
        '#cc0000', '#e60000', '#ff1a1a',
        '#ff3333', '#ff4d4d', '#ff6666',
        '#ff1a75', '#e6005c'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function randomColor() {
    // Chủ yếu tông đỏ, thêm vài màu hồng
    const colors = [
        '#cc0000', '#e60000', '#ff1a1a',
        '#ff3333', '#ff4d4d', '#ff6666',
        '#ff1a75', '#e6005c'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';

    // Kích thước ngẫu nhiên (6px – 14px)
    const size = Math.random() * 8 + 6;
    heart.style.setProperty('--size', size + 'px');

    // Thời gian rơi: 3 – 7s
    const duration = (Math.random() * 4 + 3).toFixed(1) + 's';
    heart.style.setProperty('--duration', duration);

    // Độ trong suốt
    heart.style.setProperty('--opacity', Math.random() * 0.3 + 0.7);

    // Vị trí ngang
    heart.style.left = Math.random() * 100 + 'vw';

    // Màu + glow
    heart.style.background = randomColor();
    heart.style.boxShadow = `0 0 10px ${heart.style.background}, 0 0 20px ${heart.style.background}`;

    // 🎲 Chọn ngẫu nhiên kiểu rơi theo tỉ lệ
    const rand = Math.random();
    if (rand < 0.2) {
        heart.style.animation = `fall ${duration} linear forwards, flicker 1.5s infinite alternate`;
    } else if (rand < 0.8) {
        heart.style.animation = `fallStraight ${duration} linear forwards, flicker 1.5s infinite alternate`;
    } else {
        heart.style.animation = `fallSwing ${duration} linear forwards, flicker 1.5s infinite alternate`;
    }

    document.body.appendChild(heart);

    // Nếu muốn xóa tim khi rơi xong thì bật dòng dưới:
    // setTimeout(() => heart.remove(), parseFloat(duration) * 1000);
}

// ⏳ Sinh tim liên tục + mưa tim 10%
setInterval(() => {
    if (Math.random() < 0.1) {
        let count = Math.floor(Math.random() * 6) + 5; // 5–10 tim cùng lúc
        for (let i = 0; i < count; i++) createHeart();
    } else {
        createHeart();
    }
}, 300); // số lượng trái tim xuất hiện