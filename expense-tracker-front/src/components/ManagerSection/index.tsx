import { SectionTitle } from "../SectionTitle";
import { ManagerListItem } from "../ManagerListItem";

export function ManagerSection() {
  return (
    <section>
      <div>
        <SectionTitle title="Manager" />
        <ul className="flex gap-2 justify-around pb-4 h-22">
          <ManagerListItem
            name="Accounts"
            modalName="listAccount"
            color="bg-blue-100"
          />

          <ManagerListItem
            name="Expense"
            modalName="listExpense"
            color="bg-red-100"
          />

          <ManagerListItem
            name="Category"
            modalName="listCategory"
            color="bg-yellow-100"
          />

          <ManagerListItem
            name="User"
            modalName="listUser"
            color="bg-green-100"
          />
        </ul>
      </div>
    </section>
  );
}
