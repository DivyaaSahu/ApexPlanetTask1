const bookSuggestions = [
    "📘 'The Power of Now' by Eckhart Tolle",
    "📕 '1984' by George Orwell",
    "📗 'The 7 Habits of Highly Effective People' by Stephen Covey",
    "📙 'The Subtle Art of Not Giving a F*ck' by Mark Manson",
    "📔 'Rich Dad Poor Dad' by Robert Kiyosaki"
];

function suggestBook() {
    const randomIndex = Math.floor(Math.random() * bookSuggestions.length);
    alert("Suggested Book: " + bookSuggestions[randomIndex]);
}
