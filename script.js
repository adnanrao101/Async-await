const btn = document.getElementById('btn');
const userCard = document.getElementById('userCard');

// async function banai hai
async function getRandomUser() {
  try {
    // API call ki using fetch
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();

    // ek user object liya
    const user = data.results[0];

    // HTML me user ka data show kiya
    userCard.innerHTML = `
      <img src="${user.picture.large}" alt="User Picture">
      <h2>${user.name.first} ${user.name.last}</h2>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>Location:</b> ${user.location.city}, ${user.location.country}</p>
    `;
  } catch (error) {
    userCard.innerHTML = `<p style="color:red;">Error: User fetch nahi hua 😢</p>`;
    console.error(error);
  }
}

// button click hone pe function call hoga
btn.addEventListener('click', getRandomUser);
