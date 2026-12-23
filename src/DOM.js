/*
  В функцию appendToBody передаются 3 параметра:
  tag - имя тега, content - содержимое тега и count - количество вставок.
*/
export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

/*
  Создайте дерево вложенных тегов DIV.
*/
export function generateTree(childrenCount, level) {
    function createBranch(currentLevel) {
        const element = document.createElement('div');
        element.classList.add(`item_${currentLevel}`);

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                element.appendChild(createBranch(currentLevel + 1));
            }
        }

        return element;
    }

    return createBranch(1);
}

/*
  Создайте дерево с вложенностью 3 и числом элементов в каждом узле 2.
  Замените узлы второго уровня на SECTION.
*/
export function replaceNodes() {
    const tree = generateTree(2, 3);
    const nodes = tree.querySelectorAll('.item_2');

    nodes.forEach((node) => {
        const section = document.createElement('section');
        section.className = node.className;

        while (node.firstChild) {
            section.appendChild(node.firstChild);
        }

        node.replaceWith(section);
    });

    return tree;
}
