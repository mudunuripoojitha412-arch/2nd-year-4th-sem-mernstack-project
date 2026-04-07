<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<title>Contact Manager</title>
<link rel="stylesheet" href="style.css">

</head>

<body>

<div class="container">

<h1>Contact Manager</h1>

<h3 id="contactCount">Total Contacts: 0</h3>


<input type="text" id="name" placeholder="Enter Name">

<input type="text" id="phone" placeholder="Enter Phone Number">


<select id="category">

<option value="Family">Family</option>
<option value="Friends">Friends</option>
<option value="School">School</option>
<option value="College">College</option>

</select>


<button onclick="addContact()">Add Contact</button>


<input
type="text"
id="search"
placeholder="Search Contact..."
onkeyup="searchContacts()"
>


<select id="filter" onchange="filterContacts()">

<option value="All">All Contacts</option>
<option value="Family">Family</option>
<option value="Friends">Friends</option>
<option value="School">School</option>
<option value="College">College</option>

</select>


<ul id="contactList"></ul>

</div>

<script src="script.js"></script>

</body>
</html>