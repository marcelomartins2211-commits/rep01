'use server'

import { prisma } from '@/lib/prisma'

export async function submitLead(prevState: any, formData: FormData) {
    const name = formData.get('name') as string
    const phone = formData.get('phone') as string
    const whatsapp = formData.get('whatsapp') === 'on'

    console.log('-------- PROCESSING LEAD --------')
    console.log('Name:', name)
    console.log('Phone:', phone)

    // Validate inputs
    if (!name || !phone) {
        return { success: false, message: 'Por favor, preencha todos os campos obrigatórios.' }
    }

    try {
        // Save to database
        const lead = await prisma.lead.create({
            data: {
                name,
                phone,
                whatsapp,
            },
        })

        console.log('Lead saved:', lead)
        return { success: true, message: 'Cadastro realizado com sucesso! Entraremos em contato em breve.' }
    } catch (error) {
        console.error('Error saving lead:', error)
        return { success: false, message: 'Ocorreu um erro ao salvar seus dados. Tente novamente.' }
    }
}
