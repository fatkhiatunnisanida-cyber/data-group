
const members = {
    Khiaa: {
        nama: "Nida fakhiatun nisa",
        panggilan: "Khiaa",
        umur: "17",
        lahir: "19 April 2009",
        jabatan: "Sekertaris",
        sifat: "Ceria"
    },

    Wafiq: {
        nama: "Wafiq taufiqka aliyya",
        panggilan: "Wafiq",
        umur: "17",
        lahir: "23 Oktober 2009",
        jabatan: "Wakil",
        sifat: "Baik Hati"
    },

    Kiara: {
        nama: "Kiara assyiva novyanto",
        panggilan: "Kiara",
        umur: "16",
        lahir: "29 Juni 2010",
        jabatan: "Member",
        sifat: "Perhatian"
    },

    Safina: {
        nama: "Safina aini sholichah",
        panggilan: "Safina",
        umur: "3 Maret 2010",
        lahir: "16",
        jabatan: "Ketua",
        sifat: "Penyabar"
    },

    Elena: {
        nama: "Elena azka nazha",
        panggilan: "Elena",
        umur: "17",
        lahir: "12 Mei 2009",
        jabatan: "Member",
        sifat: "Jujur"
    },

    Chintya: {
        nama: "Chintya ghaitsaa maitsaa",
        panggilan: "Chintya",
        umur: "16",
        lahir: "9 Februari 2010",
        jabatan: "Bendahara",
        sifat: "Tangguh"
    },

    Lya: {
        nama: "Zulyana",
        panggilan: "Lya",
        umur: "16",
        lahir: "29 Juni 2010",
        jabatan: "Member",
        sifat: "Cerdik"
    },

    Dinda: {
        nama: "Adinda nur rohmah",
        panggilan: "Dinda",
        umur: "17",
        lahir: "25 April 2009",
        jabatan: "Member",
        sifat: "Pintar"
    },

    Rahma: {
        nama: "Rahma aulia safitri",
        panggilan: "Rahma",
        umur: "17",
        lahir: "1 Desember 2009",
        jabatan: "Bendahara",
        sifat: "Soft Spoken"
    }
};

function showBio(name) {
    const member = members[name];

    document.getElementById("bioName").textContent = name;

    document.getElementById("bioDetails").innerHTML = `
        <p><b>Nama lengkap:</b> ${member.nama}</p>
        <p><b>Nama panggilan:</b> ${member.panggilan}</p>
        <p><b>Umur:</b> ${member.umur}</p>
        <p><b>Tanggal lahir:</b> ${member.lahir}</p>
        <p><b>Jabatan:</b> ${member.jabatan}</p>
        <p><b>Sifat:</b> ${member.sifat}</p>
    `;

    document.getElementById("popup").style.display = "flex";
}

function closeBio() {
    document.getElementById("popup").style.display = "none";
}
