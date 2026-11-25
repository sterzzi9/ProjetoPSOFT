const apiUrl = `http://localhost:8080/problemasLongitudeLatitude`;

async function mostrarMarkers() {

    try {
        const resposta = await fetch(apiUrl);

        if (!resposta.ok) throw new Error("Erro ao carregar dados do servidor.");

        const dadosMarker = await resposta.json();

        const lista = document.getElementById('listona');
        if (lista) lista.innerHTML = "";

        dadosMarker.forEach(markerData => {

            const markerConteudo = document.createElement('span');
            const li = document.createElement('li');

            markerConteudo.innerHTML = `Tipo de problema: ${markerData.tipo} <br> Descrição: ${markerData.descricao} <br> Endereço: ${markerData.endereco}`;

            const btnConcluir = document.createElement('button');
            btnConcluir.textContent = 'Marcar concluído';
            btnConcluir.className = 'btn-concluir';
            btnConcluir.onclick = () => concluirMarkers(markerData.id);

            const linha = document.createElement('hr');
            linha.style.height = '2px';
            linha.style.backgroundColor = 'black';
            linha.style.width = '100%';

            li.appendChild(markerConteudo);
            li.appendChild(btnConcluir);
            li.appendChild(linha);

            lista.appendChild(li);

        });
    } catch (erro) {
        console.error("Erro ao mostrar marcadores:", erro);
    }
}

async function concluirMarkers(id) {
    const confirmar = confirm("Deseja concluir essa ocorrência?");
    if (confirmar == true) {
        await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE',
        });
        document.getElementById('listona').innerHTML = "";
    }

    mostrarMarkers();
}

// Inicializa os marcadores
mostrarMarkers();