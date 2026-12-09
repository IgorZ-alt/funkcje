// 1. SUMA
function SUMA() {
    const a = parseInt(prompt("Podaj pierwszą liczbę całkowitą:"), 10);
    const b = parseInt(prompt("Podaj drugą liczbę całkowitą:"), 10);
    const out = document.getElementById("out-suma");

    if (Number.isNaN(a) || Number.isNaN(b)) {
        out.innerHTML = "Wprowadź poprawne liczby całkowite.";
        return;
    }

    out.innerHTML = "Suma: " + (a + b);
}

// 2. PODSTAWY
function PODSTAWY() {
    const a = parseFloat(prompt("Podaj pierwszą liczbę:"));
    const b = parseFloat(prompt("Podaj drugą liczbę:"));
    const out = document.getElementById("out-podstawy");

    if (Number.isNaN(a) || Number.isNaN(b)) {
        out.innerHTML = "Wprowadź poprawne liczby.";
        return;
    }

    const roznica = a - b;
    const iloczyn = a * b;
    let iloraz = (b === 0) ? "Nie można dzielić przez zero!" : (a / b);

    out.innerHTML = `Różnica: ${roznica}<br>Iloczyn: ${iloczyn}<br>Iloraz: ${iloraz}`;
}

// 3. KALKULATOR
function KALKULATOR() {
    const a = parseFloat(prompt("Podaj pierwszą liczbę:"));
    const b = parseFloat(prompt("Podaj drugą liczbę:"));
    const znak = prompt("Wybierz działanie (+, -, *, /):");
    const kontener = document.getElementById("wynik");

    if (Number.isNaN(a) || Number.isNaN(b)) {
        kontener.innerHTML = "Wprowadź poprawne liczby.";
        return;
    }

    let wynik;
    switch (znak ? znak.trim() : "") {
        case "+":
            wynik = a + b;
            break;
        case "-":
            wynik = a - b;
            break;
        case "*":
            wynik = a * b;
            break;
        case "/":
            wynik = (b === 0) ? "Nie można dzielić przez zero!" : (a / b);
            break;
        default:
            wynik = "Niepoprawny znak działania.";
    }

    kontener.innerHTML = "Wynik kalkulatora: " + wynik;
}

// 4. MAKS
function MAKS() {
    const a = parseFloat(prompt("Podaj pierwszą liczbę:"));
    const b = parseFloat(prompt("Podaj drugą liczbę:"));
    const c = parseFloat(prompt("Podaj trzecią liczbę:"));
    const out = document.getElementById("out-maks");

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) {
        out.innerHTML = "Wprowadź trzy poprawne liczby.";
        return;
    }

    const najwieksza = Math.max(a, b, c);
    out.innerHTML = "Największa liczba to: " + najwieksza;
}

// 5. WZROST
function WZROST() {
    const wzrost = parseFloat(prompt("Podaj swój wzrost w cm:"));
    const out = document.getElementById("out-wzrost");

    if (Number.isNaN(wzrost) || wzrost <= 0) {
        out.innerHTML = "Podaj poprawny wzrost.";
        return;
    }

    if (wzrost < 150) {
        out.innerHTML = "niski";
    } else if (wzrost > 180) {
        out.innerHTML = "wysoki";
    } else {
        out.innerHTML = "średni";
    }
}

// 6. BMI
function BMI() {
    const wzrostCm = parseFloat(prompt("Podaj wzrost w cm:"));
    const waga = parseFloat(prompt("Podaj wagę w kg:"));
    const kontener = document.getElementById("wynik");

    if (Number.isNaN(wzrostCm) || Number.isNaN(waga) || wzrostCm <= 0 || waga <= 0) {
        kontener.innerHTML = "Podaj poprawne wartości wzrostu i wagi.";
        return;
    }

    const wzrostM = wzrostCm / 100;
    const bmi = waga / (wzrostM * wzrostM);
    let komentarz = "";

    if (bmi < 18.5) {
        komentarz = "za mało!";
    } else if (bmi > 25) {
        komentarz = "za dużo!";
    } else {
        komentarz = "OK!";
    }

    kontener.innerHTML = `BMI: ${bmi.toFixed(2)} — ${komentarz}`;
}

// 7. STARSZY
function STARSZY() {
    const d1 = document.getElementById("data1").value;
    const d2 = document.getElementById("data2").value;

    if (!d1 || !d2) {
        alert("Wybierz obie daty urodzenia!");
        return;
    }

    const data1 = new Date(d1);
    const data2 = new Date(d2);

    if (data1 < data2) {
        alert("Osoba 1 jest starsza.");
    } else if (data2 < data1) {
        alert("Osoba 2 jest starsza.");
    } else {
        alert("Obie osoby są w tym samym wieku.");
    }
}

// 8. PRZESTEPNY
function PRZESTEPNY(rok) {
    if (!rok || Number.isNaN(rok)) {
        console.log("Podaj poprawny rok.");
        return;
    }

    if ((rok % 4 === 0 && rok % 100 !== 0) || (rok % 400 === 0)) {
        console.log(`Rok ${rok} jest przestępny.`);
    } else {
        console.log(`Rok ${rok} nie jest przestępny.`);
    }
}

// 9. SIŁA
function SILA() {
    const haslo = document.getElementById("haslo-input").value;
    const wynik = document.getElementById("sila-wynik");

    const maCyfre = /[0-9]/.test(haslo);
    const maDuza = /[A-ZĄĆĘŁŃÓŚŹŻ]/.test(haslo);
    const maMala = /[a-ząćęłńóśźż]/.test(haslo);
    const maSpecjalny = /[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(haslo);

    if (haslo.length <= 4) {
        wynik.innerHTML = "hasło słabe (do 4 znaków)";
    } else if (!maCyfre || !maDuza || !maMala || !maSpecjalny) {
        wynik.innerHTML = "hasło słabe (brakuje cyfry, dużej litery, małej litery lub znaku specjalnego)";
    } else if (haslo.length < 8) {
        wynik.innerHTML = "hasło średnie";
    } else {
        wynik.innerHTML = "hasło mocne";
    }
}

// 10. TROJKAT
function TROJKAT() {
    const a = parseInt(prompt("Podaj bok a (liczba całkowita):"), 10);
    const b = parseInt(prompt("Podaj bok b (liczba całkowita):"), 10);
    const c = parseInt(prompt("Podaj bok c (liczba całkowita):"), 10);

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
        console.log("Boki muszą być dodatnimi liczbami całkowitymi.");
        return;
    }

    if (a + b > c && a + c > b && b + c > a) {
        console.log(`Z boków ${a}, ${b}, ${c} DA SIĘ utworzyć trójkąt.`);
    } else {
        console.log(`Z boków ${a}, ${b}, ${c} NIE DA SIĘ utworzyć trójkąta.`);
    }
}

// 11. SZYFR
function SZYFR() {
    const tekst = document.getElementById("szyfr-input").value;
    const wyjscie = document.getElementById("szyfr-wynik");
    let zaszyfrowany = "";

    for (let i = 0; i < tekst.length; i++) {
        const kod = tekst.charCodeAt(i);

        // Małe litery a-z (97-122)
        if (kod >= 97 && kod <= 122) {
            zaszyfrowany += String.fromCharCode(((kod - 97 + 2) % 26) + 97);
        }
        // Duże litery A-Z (65-90)
        else if (kod >= 65 && kod <= 90) {
            zaszyfrowany += String.fromCharCode(((kod - 65 + 2) % 26) + 65);
        }
        // Pozostałe znaki (spacje, cyfry itp.) bez zmian
        else {
            zaszyfrowany += tekst[i];
        }
    }

    wyjscie.innerHTML = zaszyfrowany;
}
