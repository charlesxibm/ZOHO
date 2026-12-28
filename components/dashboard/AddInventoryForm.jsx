"use client";

import SubmitButton from "@/components/FormInputs/SubmitButton";
import TextareaInput from "@/components/FormInputs/TextareaInput";
import TextInput from "@/components/FormInputs/TextInput";
import SelectInput from "../FormInputs/SelectInput";
import React from "react";
import { useForm } from "react-hook-form";
import { makeGetRequest, makePostRequest } from "@/lib/apiRequest";

export default function AddInventoryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  // function onSubmit(data){
  // console.log(data)
  // }

  const [warehouses, setWarehouses] = React.useState([]);
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    async function fetchData() {
      try {
        const warehouseData = await makeGetRequest("/api/warehouse");

        setWarehouses(
          warehouseData.map((warehouse) => ({
            label: warehouse.title,
            value: warehouse.id,
          })),
        );

        const itemsData = await makeGetRequest("/api/items");

        setItems(
          itemsData.map((item) => ({
            label: item.title,
            value: item.id,
          })),
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  const onSubmit = async (data) => {
    console.log(data);
    makePostRequest("/api/adjustments/add", data, "Add Adjustment", reset);
  };

  const onError = (errors) => {
    console.log("Validation errors:", errors);
  };
  // onSubmit={handleSubmit(onSubmit)}
  return (
    <form
      onSubmit={handleSubmit(onSubmit, onError)}
      className="w-full max-w-3xl bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs mx-auto my-3"
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <SelectInput
          name="itemId"
          label="Select the Item to add"
          register={register}
          errors={errors}
          options={items}
          className="w-full"
        />
        <TextInput
          label="Enter qty of Stock to Add"
          name="addStockQty"
          register={register}
          errors={errors}
          isRequired={true}
          className="w-full"
          type="number"
        />
        <TextInput
          label="Reference Number"
          type="number"
          name="referenceNumber"
          register={register}
          errors={errors}
          isRequired={true}
          className="w-full"
        />

        <SelectInput
          name="warehouseId"
          label="Select the warehouse to receive stock"
          register={register}
          errors={errors}
          isRequired={true}
          options={warehouses}
          className="w-full"
        />

        <TextareaInput
          label="Adjustment Notes"
          name="notes"
          register={register}
          errors={errors}
          isRequired={true}
        />
      </div>
      <SubmitButton title="Add Stock" />
    </form>
  );
}
