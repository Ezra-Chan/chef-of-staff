import { useState, useEffect, useMemo } from "react";
import { getDishes, saveDishes, addDish, deleteDish } from "./utils/storage";
import { INITIAL_DISHES } from "./data/initialDishes";
import { getCurrentSeason } from "./utils/season";
import { generateMenu } from "./utils/menuGenerator";
import {
  Dish,
  Season,
  MenuResult as MenuResultType,
  Cuisine,
  DishCategory,
} from "./types";
import {
  NavBar,
  Tabs,
  Button,
  Input,
  List,
  Card,
  Tag,
  Space,
  Modal,
  Form,
  Checkbox,
  Toast,
} from "antd-mobile";

function App() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [currentSeason, setCurrentSeason] = useState<Season>("春季");
  const [totalPrice, setTotalPrice] = useState(800);
  const [coldDishCount, setColdDishCount] = useState(4);
  const [hotDishCount, setHotDishCount] = useState(6);
  const [menuResult, setMenuResult] = useState<MenuResultType | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const stored = getDishes();
    if (stored.length === 0) {
      saveDishes(INITIAL_DISHES);
      setDishes(INITIAL_DISHES);
    } else {
      setDishes(stored);
    }
    setCurrentSeason(getCurrentSeason());
  }, []);

  const filteredDishes = useMemo(() => {
    if (!searchText) return dishes;
    const text = searchText.toLowerCase();
    return dishes.filter(
      d =>
        d.name.toLowerCase().includes(text) ||
        d.cuisine.toLowerCase().includes(text),
    );
  }, [dishes, searchText]);

  const handleGenerate = () => {
    if (dishes.length === 0) {
      Toast.show({ content: "菜品库为空，请先添加菜品", position: "top" });
      return;
    }
    const result = generateMenu(dishes, {
      totalPrice,
      season: currentSeason,
      coldDishCount,
      hotDishCount,
    });
    setMenuResult(result);
    if (result.items.length === 0) {
      Toast.show({
        content: "当前时令菜品不足，请调整参数或添加菜品",
        position: "top",
      });
    }
  };

  const handleSaveDish = (dish: Dish) => {
    if (editingDish) {
      const newDishes = dishes.map(d => (d.id === dish.id ? dish : d));
      saveDishes(newDishes);
      setDishes(newDishes);
    } else {
      const newDish = { ...dish, id: "dish_" + Date.now() };
      const newDishes = [...dishes, newDish];
      addDish(newDish);
      setDishes(newDishes);
    }
    setEditingDish(null);
    Toast.show({
      content: editingDish ? "修改成功" : "添加成功",
      position: "top",
    });
  };

  const handleDeleteDish = (id: string) => {
    Modal.confirm({
      content: "确定要删除这道菜吗？",
      onConfirm: () => {
        deleteDish(id);
        setDishes(dishes.filter(d => d.id !== id));
        Toast.show({ content: "删除成功", position: "top" });
      },
    });
  };

  const newDish = (): Dish => ({
    id: "",
    name: "",
    cuisine: "川菜",
    season: ["春季", "夏季", "秋季", "冬季"],
    category: "热菜",
    cost: 20,
    price: 50,
  });

  const GeneratorTab = () => (
    <div>
      <Card>
        <div style={{ padding: "12px 0" }}>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ color: "#666", marginBottom: "8px" }}>时令</div>
            <Tag color="#87d068" round>
              {currentSeason}
            </Tag>
          </div>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ color: "#666", marginBottom: "8px" }}>总价（元）</div>
            <Input
              type="number"
              value={String(totalPrice)}
              onChange={v => setTotalPrice(Number(v) || 0)}
              placeholder="请输入总价"
            />
          </div>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ color: "#666", marginBottom: "8px" }}>冷菜数量</div>
            <Input
              type="number"
              value={String(coldDishCount)}
              onChange={v => setColdDishCount(Number(v) || 0)}
              placeholder="请输入冷菜数量"
            />
          </div>
          <div style={{ marginBottom: "16px" }}>
            <div style={{ color: "#666", marginBottom: "8px" }}>热菜数量</div>
            <Input
              type="number"
              value={String(hotDishCount)}
              onChange={v => setHotDishCount(Number(v) || 0)}
              placeholder="请输入热菜数量"
            />
          </div>
          <Button block color="primary" onClick={handleGenerate}>
            生成菜单
          </Button>
        </div>
      </Card>

      {menuResult && menuResult.items.length > 0 && (
        <Card title="推荐菜单" style={{ marginTop: "12px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                textAlign: "center",
                padding: "12px",
                background: "#f5f5f5",
                borderRadius: "8px",
              }}
            >
              <div style={{ fontSize: "12px", color: "#666" }}>总成本</div>
              <div style={{ fontSize: "20px", fontWeight: "bold" }}>
                ¥{menuResult.totalCost}
              </div>
            </div>
            <div
              style={{
                textAlign: "center",
                padding: "12px",
                background: "#f5f5f5",
                borderRadius: "8px",
              }}
            >
              <div style={{ fontSize: "12px", color: "#666" }}>总售价</div>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#e74c3c",
                }}
              >
                ¥{menuResult.totalPrice}
              </div>
            </div>
            <div
              style={{
                textAlign: "center",
                padding: "12px",
                background: "#f5f5f5",
                borderRadius: "8px",
              }}
            >
              <div style={{ fontSize: "12px", color: "#666" }}>毛利率</div>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "bold",
                  color: "#52c41a",
                }}
              >
                {menuResult.grossMargin}%
              </div>
            </div>
          </div>
          <List>
            {menuResult.items.map((item, idx) => (
              <List.Item
                key={item.dish.id}
                prefix={<span style={{ fontWeight: "bold" }}>{idx + 1}.</span>}
              >
                <div>
                  <div>{item.dish.name}</div>
                  <div style={{ fontSize: "12px", color: "#999" }}>
                    <Tag
                      color={
                        item.dish.category === "冷菜" ? "success" : "danger"
                      }
                    >
                      {item.dish.category}
                    </Tag>
                    {item.dish.cuisine} · 售价¥{item.dish.price} · 成本¥
                    {item.dish.cost}
                  </div>
                </div>
              </List.Item>
            ))}
          </List>
        </Card>
      )}
    </div>
  );

  const LibraryTab = () => (
    <div>
      <Card style={{ marginBottom: "12px" }}>
        <Input
          placeholder="搜索菜品名称或菜系"
          value={searchText}
          onChange={setSearchText}
          clearable
        />
        <div style={{ marginTop: "8px", fontSize: "12px", color: "#999" }}>
          共 {filteredDishes.length} 道菜品
        </div>
      </Card>

      <Button
        block
        color="primary"
        onClick={() => setEditingDish(newDish())}
        style={{ marginBottom: "12px" }}
      >
        + 添加菜品
      </Button>

      {editingDish ? (
        <DishForm
          dish={editingDish}
          onSave={handleSaveDish}
          onCancel={() => setEditingDish(null)}
        />
      ) : (
        <Card>
          <List>
            {filteredDishes.map(dish => (
              <List.Item
                key={dish.id}
                prefix={
                  <div>
                    <div style={{ fontWeight: "bold" }}>{dish.name}</div>
                    <div style={{ fontSize: "12px", color: "#999" }}>
                      <Tag
                        color={dish.category === "冷菜" ? "success" : "danger"}
                      >
                        {dish.category}
                      </Tag>
                      {dish.cuisine} · ¥{dish.cost}/¥{dish.price}
                    </div>
                  </div>
                }
                extra={
                  <Space>
                    <Button
                      size="small"
                      fill="outline"
                      onClick={() => setEditingDish(dish)}
                    >
                      编辑
                    </Button>
                    <Button
                      size="small"
                      fill="outline"
                      color="danger"
                      onClick={() => handleDeleteDish(dish.id)}
                    >
                      删除
                    </Button>
                  </Space>
                }
              />
            ))}
          </List>
          {filteredDishes.length === 0 && (
            <div
              style={{ padding: "40px", textAlign: "center", color: "#999" }}
            >
              {searchText ? "没有找到匹配的菜品" : "暂无菜品，请添加"}
            </div>
          )}
        </Card>
      )}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <NavBar
        style={{ background: "#fff", position: "sticky", top: 0, zIndex: 100 }}
      >
        🍽️ 餐谋长
      </NavBar>
      <Tabs
        activeKey={String(activeTab)}
        onChange={key => setActiveTab(Number(key))}
      >
        <Tabs.Tab title="菜单生成" key="0">
          <GeneratorTab />
        </Tabs.Tab>
        <Tabs.Tab title="菜品库管理" key="1">
          <LibraryTab />
        </Tabs.Tab>
      </Tabs>
    </div>
  );
}

function DishForm({
  dish,
  onSave,
  onCancel,
}: {
  dish: Dish;
  onSave: (d: Dish) => void;
  onCancel: () => void;
}) {
  const [form] = Form.useForm();
  const [seasons, setSeasons] = useState<Season[]>(dish.season);

  useEffect(() => {
    form.setFieldsValue(dish);
  }, [dish, form]);

  const toggleSeason = (season: Season) => {
    if (seasons.includes(season)) setSeasons(seasons.filter(s => s !== season));
    else setSeasons([...seasons, season]);
  };

  const handleSubmit = () => {
    const values = form.getFieldsValue();
    onSave({ ...dish, ...values, season: seasons });
  };

  return (
    <Card title={dish.id ? "编辑菜品" : "添加菜品"}>
      <Form form={form} layout="horizontal">
        <Form.Item
          name="name"
          label="菜品名称"
          rules={[{ required: true, message: "请输入菜品名称" }]}
        >
          <Input placeholder="请输入菜品名称" />
        </Form.Item>
        <Form.Item name="cuisine" label="菜系">
          <select
            value={dish.cuisine}
            onChange={e => form.setFieldValue("cuisine", e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #e5e5e5",
            }}
          >
            {[
              "川菜",
              "粤菜",
              "鲁菜",
              "苏菜",
              "浙菜",
              "闽菜",
              "湘菜",
              "徽菜",
            ].map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Form.Item>
        <Form.Item name="category" label="分类">
          <select
            value={dish.category}
            onChange={e => form.setFieldValue("category", e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #e5e5e5",
            }}
          >
            <option value="冷菜">冷菜</option>
            <option value="热菜">热菜</option>
          </select>
        </Form.Item>
        <Form.Item label="适合季节">
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {(["春季", "夏季", "秋季", "冬季"] as Season[]).map(s => (
              <Checkbox
                key={s}
                checked={seasons.includes(s)}
                onChange={() => toggleSeason(s)}
              >
                {s}
              </Checkbox>
            ))}
          </div>
        </Form.Item>
        <Form.Item name="cost" label="成本（元）">
          <Input type="number" placeholder="请输入成本" />
        </Form.Item>
        <Form.Item name="price" label="售价（元）">
          <Input type="number" placeholder="请输入售价" />
        </Form.Item>
      </Form>
      <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
        <Button block onClick={onCancel}>
          取消
        </Button>
        <Button block color="primary" onClick={handleSubmit}>
          保存
        </Button>
      </div>
    </Card>
  );
}

export default App;
