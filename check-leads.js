const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    try {
        const leads = await prisma.lead.findMany();
        console.log('--- LEADS ENCONTRADOS ---');
        if (leads.length === 0) {
            console.log('Nenhum registro encontrado na tabela Lead.');
        } else {
            console.log(JSON.stringify(leads, null, 2));
        }
        console.log('-------------------------');
    } catch (error) {
        console.error('Erro ao buscar leads:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
