@echo off
REM Test Step 1 - AuditLogger
echo === Testing Step 1: AuditLogger ===
curl -X POST http://localhost:3000/api/animals ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"TestAnimal\",\"species\":\"Leone\",\"age\":5}" 

echo.
echo === Testing Step 2: Razione (Dieta) ===
curl http://localhost:3000/api/animals/1/razione

echo.
echo === Testing Step 5: Notifier with full enclosure ===
curl -X POST http://localhost:3000/api/enclosures ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Gabbia Test\",\"habitat\":\"savana\",\"capacity\":1}"

echo.
echo === Creating adoption for Step 6 ===
curl -X POST http://localhost:3000/api/adoptions ^
  -H "Content-Type: application/json" ^
  -d "{\"sponsorName\":\"Mario\",\"animalId\":1,\"type\":\"premium\"}"

echo.
echo === Testing adoption list ===
curl http://localhost:3000/api/adoptions
