document.addEventListener('DOMContentLoaded',all)
    const invoiceTable = document.querySelector('tbody')
    const invoiceTotal = document.getElementById('invoiceTotal');
    const addbutton = document.querySelector('.add-button')
    
    function all(){

    /**
     * TODO: Initialiser l'état de la facture dès que la page est chargée
     * - Sélectionner toutes les lignes du tableau
     * - Appeler updateItemTotal sur chaque ligne pour recalculer les totaux existants
     * - Appeler updateInvoiceTotal pour afficher le total global correct
     */

    // Ces références seront réutilisées dans plusieurs fonctions
    

    addbutton.addEventListener('click',addNewItem)

    invoiceTable.querySelectorAll('tr').forEach(row => {
        const quantityInput = row.children[1].children[0]
        const priceInput = row.children[2].children[0]
        let quantity = quantityInput.valueAsNumber
        let price = priceInput.valueAsNumber

        quantityInput.addEventListener('keyup', () => {
            quantity = quantityInput.valueAsNumber;
            row.querySelector('.itemTotal').textContent= quantity*price
            calculerTotal()
        })
        priceInput.addEventListener('keyup', () => {
            price = priceInput.valueAsNumber
            row.querySelector('.itemTotal').textContent = quantity*price
            calculerTotal()
        })
    });

    function addNewItem(){
        invoiceTable.innerHTML+=
        `<tr>
        <td>Article ${invoiceTable.querySelectorAll('tr').length}</td>
        <td><input type="number" value="1" class="quantity" min="0"></td>
        <td><input type="number" value="10" class="unitPrice" min="0" step="0.01"></td>
        <td class="itemTotal">10.00</td>
        </tr>`
        all()
    }


    function calculerTotal(){
        let total = 0
        const totals = document.querySelectorAll('.itemTotal')
        totals.forEach(Element => {
            total += parseInt(Element.textContent)
        })
        invoiceTotal.textContent= total

    }


    /**
     * Fonction pour mettre à jour le total d'un article (ligne du tableau)
     * TODO:
     * - Récupérer les inputs .quantity et .unitPrice à l'intérieur de `row`
     * - Convertir leurs valeurs en nombres (parseFloat / Number)
     * - Calculer le total (quantité * prix)
     * - Mettre à jour la cellule .itemTotal avec un format à deux décimales
     * - Retourner le total calculé afin de pouvoir le réutiliser
     */
    function updateItemTotal(row) {

    }


    /**
     * Fonction pour mettre à jour le total global de la facture
     * TODO:
     * - Parcourir toutes les lignes du corps du tableau
     * - Utiliser updateItemTotal(row) pour récupérer chaque total (ou lire la cellule .itemTotal)
     * - Additionner tous les totaux de lignes
     * - Mettre à jour le texte de `invoiceTotal` avec la somme formatée en deux décimales
     */
    function updateInvoiceTotal() {

    }


    /**
     * Fonction pour ajouter une nouvelle ligne d'article dans la facture
     * TODO:
     * - Créer un nouvel élément <tr>
     * - Ajouter les cellules nécessaires (nom, inputs quantité/prix, total)
     * - Veiller à ce que les inputs aient les mêmes classes que les autres lignes
     * - Ajouter des écouteurs d'événement sur les inputs pour recalculer les totaux en direct
     * - Insérer la nouvelle ligne dans `invoiceTable`
     * - Appeler updateInvoiceTotal pour recalculer le total global après l'ajout
     */
    


    /**
     * Bonus facultatif si les TODO précédents sont terminés:
     * - Ajouter un bouton "Supprimer" sur chaque ligne
     * - Lorsque l'utilisateur clique dessus, retirer la ligne et recalculer le total via updateInvoiceTotal
     */

};
