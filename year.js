if (document.getElementById("year")) { 
    document.getElementById("year").innerHTML = `&copy; ${new Date().getFullYear()} The Lunar Archive`;
} else if (document.getElementById("service")) {
    document.getElementById("service").innerHTML = `Copyright &copy; [slashing__moon] - ${new Date().getFullYear()}`;
} else {};