const singers = [
    {
        name: "Drake",
        bestSongs: "Headlines, Passionfruit",
        dob: "10/24/1986",
        hometown: "Toronto, Canada"
    },
    {
        name: "The Weeknd",
        bestSongs: "Blinding Lights, The Hills",
        dob: "2/16/1990",
        hometown: "Toronto, Canada"
    },
    {
        name: "Post Malone",
        bestSongs: "Circles, Congratulations",
        dob: "7/4/1995",
        hometown: "Syracuse, New York"
    },
    {
        name: "Morgan Wallen",
        bestSongs: "Last Night, Wasted On You",
        dob: "5/13/1993",
        hometown: "Sneedville, Tennessee"
    },
    {
        name: "Luke Combs",
        bestSongs: "Beautiful Crazy, Fast Car",
        dob: "3/2/1990",
        hometown: "Charlotte, North Carolina"
    }
];

const tableBody = document.getElementById("singerTableBody");

for (let i = 0; i < singers.length; i++) {
    let row = `
        <tr>
            <td>${singers[i].name}</td>
            <td>${singers[i].bestSongs}</td>
            <td>${singers[i].dob}</td>
            <td>${singers[i].hometown}</td>
        </tr>
    `;

    tableBody.innerHTML += row;
}