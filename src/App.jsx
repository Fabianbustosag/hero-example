import { Label, ListBox, Select, ToastProvider } from "@heroui/react";

import { BasicAlert } from "./components/BasicAlert";
import { BasicDatePicker } from "./components/BasicDatePicker";
import { BasicForm } from "./components/BasicForm";
import { BasicToast } from "./components/BasicToast";
import { BasicTable } from "./components/BasicTable";
import { BasicModal } from "./components/BasicModal";

export default function App() {
  return (
    <>
      <ToastProvider />

      <main className="flex flex-col w-full min-h-screen gap-10 p-6">

        {/* Sección de inputs */}
        <section className="flex flex-wrap justify-center items-center gap-6">
          <MultipleSelect />
          <BasicDatePicker />
        </section>

        {/* Sección de formularios */}
        <section className="flex flex-col justify-center items-center gap-6 ">
          <BasicAlert />
          <div className="w-[400px] h-[300px] border rounded-xl flex items-center justify-center">
            <BasicForm />
          </div>
          <div className="w-[600px] h-[100px] border rounded-xl flex flex-col items-center justify-center bg-gray-100">
            <BasicToast />
            <BasicModal />
          </div>
        </section>

        {/* Sección de tabla */}
        <section className="flex justify-center">
          <BasicTable />
        </section>

      </main>
    </>
  );
}

function MultipleSelect() {
  return (
    <Select
      className="w-[256px]"
      placeholder="Select countries"
      selectionMode="multiple"
    >
      <Label>Countries to Visit</Label>

      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>

      <Select.Popover>
        <ListBox selectionMode="multiple">
          <ListBox.Item id="argentina" textValue="Argentina">
            Argentina
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="venezuela" textValue="Venezuela">
            Venezuela
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="japan" textValue="Japan">
            Japan
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="france" textValue="France">
            France
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="italy" textValue="Italy">
            Italy
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="spain" textValue="Spain">
            Spain
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="thailand" textValue="Thailand">
            Thailand
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="new-zealand" textValue="New Zealand">
            New Zealand
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="iceland" textValue="Iceland">
            Iceland
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

