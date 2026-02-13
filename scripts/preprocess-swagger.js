
import fs from 'fs';
import path from 'path';

const inputFile = 'swagger.json';
const outputFile = 'swagger-preprocessed.json';

// Read swagger.json
try {
    const swagger = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

    // Traverse and modify
    function traverse(obj) {
        if (obj && typeof obj === 'object') {
            // Check if it's a schema definition with enum
            if (Array.isArray(obj.enum) && (obj.type === 'number' || obj.type === 'integer')) {
                const originalEnum = obj.enum;
                const newEnum = [];
                const enumDescriptions = [];
                let hasComments = false;

                for (const item of originalEnum) {
                    if (typeof item === 'string' && item.includes(' // ')) {
                        hasComments = true;
                        const parts = item.split(' // ');
                        const value = Number(parts[0].trim());
                        const comment = parts[1].trim();

                        newEnum.push(value);
                        enumDescriptions.push(`${value}: ${comment}`);
                    } else {
                        // Keep as is if no comment or not a string, but try to convert to number if possible/needed?
                        // The requirement specifically mentions "values like '9001 // Employee group'".
                        // If it's just a number already, keep it. output type is number.
                        newEnum.push(item);
                    }
                }

                if (hasComments) {
                    obj.enum = newEnum;
                    // Append to description
                    const enumDescString = enumDescriptions.join('<br> ');
                    if (obj.description) {
                        obj.description += '<br><br>Values:<br>' + enumDescString;
                    } else {
                        obj.description = 'Values:<br>' + enumDescString;
                    }
                }
            }

            for (const key in obj) {
                traverse(obj[key]);
            }
        }
    }

    traverse(swagger);

    // Write swager-preprocessed.json
    fs.writeFileSync(outputFile, JSON.stringify(swagger, null, 2));
    console.log(`Successfully processed ${inputFile} to ${outputFile}`);

} catch (err) {
    console.error("Error processing swagger.json:", err);
    process.exit(1);
}
