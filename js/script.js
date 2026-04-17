function showDetails(place) {

let data = "";

// ===== DAGDUSHETH + SHANIWAR =====
if(place === "dagdusheth" || place === "shaniwar") {

```
data = `
<div class="infoBox">
  <h2>📍 Nearby Places</h2>
  <p>Shaniwar Wada</p>
  <p>Lal Mahal</p>
</div>

<div class="infoBox">
  <h2>🛍️ Shopping</h2>
  <p><b>Tulshibaug</b> – Earrings, Jewellery, Sarees</p>
  <p><b>Laxmi Road</b> – Traditional Wear</p>
  <p><b>Raviwar Peth</b> – Electronics</p>
</div>

<div class="infoBox">
  <h2>🍴 Food</h2>
  <p>Kaka Halwai</p>
  <p>Budhani Wafers</p>
  <p>Vaishali</p>
</div>
`;
```

}

// ===== SARAS BAUG =====
if(place === "saras") {

```
data = `
<div class="infoBox">
  <h2>📍 Nearby Places</h2>
  <p>Parvati Hill</p>
  <p>Taljai Hill</p>
  <p>Peshwe Park</p>
</div>

<div class="infoBox">
  <h2>🛍️ Shopping</h2>
  <p>Swargate Market</p>
</div>

<div class="infoBox">
  <h2>🍴 Food</h2>
  <p>Ganraj Restaurant</p>
  <p>Cafe Durga</p>
</div>
`;
```

}

// ===== BOTANICAL =====
if(place === "garden") {

```
data = `
<div class="infoBox">
  <h2>📍 Nearby Places</h2>
  <p>Pune University</p>
  <p>Baner Hills</p>
</div>

<div class="infoBox">
  <h2>🛍️ Shopping</h2>
  <p>Westend Mall</p>
  <p>Aundh Street</p>
</div>

<div class="infoBox">
  <h2>🍴 Food</h2>
  <p>Cafe Peter</p>
  <p>Barbeque Nation</p>
</div>
`;
```

}

document.getElementById("details").innerHTML = data;
}
