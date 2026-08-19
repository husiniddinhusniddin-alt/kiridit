const fs = require('fs');
const path = require('path');

const customerPages = ['Home', 'Catalog', 'ProductDetails', 'Cart', 'Checkout', 'Dashboard'];
const adminPages = ['Dashboard', 'Products', 'Credits', 'Orders', 'Customers'];

const createPage = (dir, name) => {
  const content = `import React from 'react';\n\nexport const ${name} = () => {\n  return (\n    <div className="p-8">\n      <h1 className="text-2xl font-bold">${name} Page</h1>\n    </div>\n  );\n};\n`;
  fs.writeFileSync(path.join(__dirname, 'src', 'pages', dir, `${name}.tsx`), content);
};

customerPages.forEach(p => createPage('customer', p));
adminPages.forEach(p => createPage('admin', p));

console.log('Placeholders created!');
