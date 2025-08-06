
export default function ResumePreview({ fields }) {
    const data = fields;
  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Резюме</h2>

      <section className="mb-4">
        <h3 className="font-semibold">Личная информация</h3>
        <p><strong>ФИО:</strong> {data.lastName} {data.firstName} {data.middleName}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Телефон:</strong> {data.phone}</p>
        <p><strong>Дата рождения:</strong> {data.birthDate}</p>
        <p><strong>Город:</strong> {data.city}</p>
      </section>

      <section className="mb-4">
        <h3 className="font-semibold">Образование</h3>
        <p><strong>Уровень:</strong> {data.educationLevel}</p>
        <p><strong>ВУЗ:</strong> {data.university}</p>
        <p><strong>Факультет:</strong> {data.faculty}</p>
        <p><strong>Период обучения:</strong> {data.educationPeriod}</p>
      </section>

      <section className="mb-4">
        <h3 className="font-semibold">Опыт работы</h3>
        <p><strong>Компания:</strong> {data.company}</p>
        <p><strong>Должность:</strong> {data.position}</p>
        <p><strong>Период работы:</strong> {data.workPeriod}</p>
        {data.responsibility && (
          <p><strong>Обязанности:</strong> {data.responsibility}</p>
        )}
      </section>

      <section className="mb-4">
        <h3 className="font-semibold">Навыки и другое</h3>
        <p><strong>Навыки:</strong> {data.skills}</p>
        {data.languages && <p><strong>Языки:</strong> {data.languages}</p>}
        <p><strong>Готовность к переезду:</strong> {data.relocationReady ? 'Да' : 'Нет'}</p>
        {data.comment && (
          <p><strong>Комментарий:</strong> {data.comment}</p>
        )}
      </section>
    </div>
  )
}
