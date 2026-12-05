* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
    scroll-behavior: smooth;
}

body {
    background-color: #fffaf3;
    color: #333;
}

/* Navigation */
header {
    background: #ff914d;
    padding: 18px 5%;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.navbar h1 {
    color: white;
    font-size: 28px;
}

.navbar ul {
    display: flex;
    list-style: none;
    gap: 22px;
}

.navbar a {
    color: white;
    text-decoration: none;
    font-weight: bold;
}

.navbar a:hover {
    color: #333;
}

.cart-btn {
    background: white;
    color: #ff7835;
    padding: 10px 16px;
    border: none;
    border-radius: 20px;
    cursor: pointer;
}

/* Hero */
.hero {
    height: 450px;
    background:
    linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)),
    url("https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1600")
    center/cover;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    color: white;
}

.hero-content h2 {
    font-size: 45px;
    margin-bottom: 15px;
}

.hero-content p {
    font-size: 20px;
    margin-bottom: 25px;
}

.btn {
    display: inline-block;
    background: #ff914d;
    color: white;
    padding: 13px 28px;
    text-decoration: none;
    border-radius: 25px;
}

/* Common sections */
section {
    padding: 55px 8%;
    text-align: center;
}

section h2 {
    color: #ff7835;
    font-size: 30px;
    margin-bottom: 30px;
}

/* About */
.about p {
    max-width: 750px;
    margin: auto;
    line-height: 1.8;
    font-size: 17px;
}

/* Categories */
.category-container {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
}

.category {
    background: #ffe0c7;
    width: 150px;
    padding: 25px;
    border-radius: 15px;
    font-size: 40px;
    transition: 0.3s;
}

.category h3 {
    font-size: 18px;
    margin-top: 10px;
}

.category:hover {
    transform: translateY(-8px);
    background: #ffc49e;
}

/* Products */
.product-container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
}

.product-card {
    background: white;
    padding: 15px;
    border-radius: 15px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.1);
    transition: 0.3s;
}

.product-card:hover {
    transform: translateY(-7px);
}

.product-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 10px;
}

.product-card h3 {
    margin: 15px 0;
}

.product-card p {
    color: #ff7835;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 15px;
}

.product-card button,
.contact button {
    background: #ff914d;
    color: white;
    border: none;
    padding: 11px 20px;
    border-radius: 20px;
    cursor: pointer;
}

.product-card button:hover,
.contact button:hover {
    background: #e66c25;
}

/* Services */
.service-container {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
}

.service-card {
    background: #ffe0c7;
    padding: 30px;
    width: 250px;
    border-radius: 15px;
}

.service-card h3 {
    margin-bottom: 15px;
    color: #e66c25;
}

/* Contact */
.contact form {
    max-width: 500px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.contact input,
.contact textarea {
    padding: 14px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 15px;
}

.contact textarea {
    height: 120px;
    resize: vertical;
}

/* Footer */
footer {
    background: #333;
    color: white;
    text-align: center;
    padding: 30px;
    line-height: 2;
}

/* Mobile Responsive */
@media (max-width: 850px) {
    .product-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .navbar {
        justify-content: center;
    }

    .navbar ul {
        justify-content: center;
        flex-wrap: wrap;
    }
}

@media (max-width: 500px) {
    .product-container {
        grid-template-columns: 1fr;
    }

    .hero-content h2 {
        font-size: 30px;
    }

    .navbar ul {
        gap: 12px;
    }
}
